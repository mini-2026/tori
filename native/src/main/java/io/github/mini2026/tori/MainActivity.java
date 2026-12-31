package io.github.mini2026.tori;

import android.app.Activity;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * 토리 안드로이드 앱. 화면은 앱 안의 웹 파일(assets)이고, 폰 기능만 여기서 해요:
 * 사진 고르기, 이미지를 갤러리에 저장, 백업 파일 저장. 인터넷은 새 버전을 확인할 때만 써요.
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String REPO = "mini-2026/tori";
    static final int REQ_PICK = 71, REQ_SAVE = 74;
    static final long MAX_FILE = 210L << 20;

    WebView web;
    ValueCallback<Uri[]> pickCb;
    final ExecutorService io = Executors.newSingleThreadExecutor();

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        // 저장 창이 떠 있는 동안 화면이 다시 만들어졌으면 임시 파일을 남겨 둬요
        saveKind = b == null ? "" : b.getString("saveKind", "");
        if (saveKind.isEmpty()) tmpFile().delete();
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#F1F0ED"));
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSupportMultipleWindows(false);
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.addJavascriptInterface(new Bridge(), "Bridge");
        web.loadUrl("https://" + HOST + "/index.html");
        takeMoodFromIntent(getIntent());
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); b.putString("saveKind", saveKind); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() {
        io.shutdown();
        web.removeJavascriptInterface("Bridge");
        web.destroy();
        super.onDestroy();
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("(window.onBackKey&&window.onBackKey())?1:0", v -> { if (!"1".equals(v)) finish(); });
    }

    private String pendingMood = null;

    /** 위젯에서 기분을 눌렀을 때 들어온 값을 받아 둔다. */
    private void takeMoodFromIntent(Intent i) {
        if (i == null) return;
        String m = i.getStringExtra(ToriWidget.EXTRA_MOOD);
        if (m != null && m.length() > 0 && m.length() <= 8) {
            pendingMood = m;
            i.removeExtra(ToriWidget.EXTRA_MOOD);
            js("window.onWidgetMood&&window.onWidgetMood()");
        }
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        takeMoodFromIntent(i);
    }

    void js(final String code) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript(code, null); }); }
    void saved(String kind, int r) { js("window.onFileSaved&&window.onFileSaved('" + ("image".equals(kind) ? "image" : "backup") + "'," + r + ")"); }

    void openExternal(String url) {
        try {
            Uri u = Uri.parse(url);
            if (!"https".equals(u.getScheme())) return;
            startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (Exception ignored) { }
    }

    static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
    }

    static String mime(String p) {
        String l = p.toLowerCase();
        if (l.endsWith(".html")) return "text/html";
        if (l.endsWith(".js")) return "text/javascript";
        if (l.endsWith(".css")) return "text/css";
        if (l.endsWith(".json") || l.endsWith(".webmanifest")) return "application/json";
        if (l.endsWith(".woff")) return "font/woff";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".webp")) return "image/webp";
        if (l.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    /** 앱 안 파일만 보여 줘요. 다른 주소로 가는 링크는 브라우저로 열어요(https만). */
    class Client extends WebViewClient {
        // 화면이 꺼진 사이 휴대폰이 앱 화면만 정리하면 앱이 꺼지지 않고 다시 띄워요
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            if (!"https".equals(u.getScheme())) return notFound();
            String p = u.getPath();
            if (p == null || p.equals("/")) p = "/index.html";
            if (p.contains("..") || p.contains("\\")) return notFound();
            try {
                String m = mime(p);
                boolean text = m.startsWith("text/") || m.equals("application/json");
                return new WebResourceResponse(m, text ? "utf-8" : null, getAssets().open(p.substring(1)));
            } catch (IOException e) {
                return notFound();
            }
        }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
            openExternal(u.toString());
            return true;
        }
    }

    /** 파일 고르기: 사진은 여러 장, 백업 파일은 한 개 */
    class Chrome extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
            if (pickCb != null) pickCb.onReceiveValue(null);
            pickCb = cb;
            String[] at = params.getAcceptTypes();
            boolean images = at != null && at.length > 0 && at[0] != null && at[0].startsWith("image/");
            Intent i = new Intent(Intent.ACTION_GET_CONTENT);
            i.addCategory(Intent.CATEGORY_OPENABLE);
            i.setType(images ? "image/*" : "*/*");
            i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, images);
            try {
                startActivityForResult(i, REQ_PICK);
            } catch (Exception e) {
                pickCb = null;
                cb.onReceiveValue(null);
            }
            return true;
        }
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_PICK) {
            Uri[] out = null;
            if (res == RESULT_OK && data != null) {
                ArrayList<Uri> l = new ArrayList<>();
                ClipData c = data.getClipData();
                if (c != null) { for (int i = 0; i < c.getItemCount(); i++) add(l, c.getItemAt(i).getUri()); }
                else add(l, data.getData());
                if (!l.isEmpty()) out = l.toArray(new Uri[0]);
            }
            if (pickCb != null) { pickCb.onReceiveValue(out); pickCb = null; }
        } else if (req == REQ_SAVE) {
            final Uri dest = res == RESULT_OK && data != null ? data.getData() : null;
            final String kind = saveKind;
            saveKind = "";
            if (dest == null) { tmpFile().delete(); saved(kind, 0); return; }
            io.execute(() -> { boolean ok = copyTo(dest); tmpFile().delete(); saved(kind, ok ? 1 : -1); });
        }
    }
    /** 다른 앱이 준 content 주소만 받아요 (앱 안 파일 주소는 거절) */
    void add(ArrayList<Uri> l, Uri u) { if (u != null && "content".equals(u.getScheme())) l.add(u); }

    // ---------- 파일 저장: 화면에서 조각(base64)으로 받아 캐시에 모은 뒤 저장해요 ----------
    OutputStream out = null;
    long size = 0;
    String saveKind = "";
    File tmpFile() { return new File(getCacheDir(), "tori-save.tmp"); }
    synchronized boolean fileStart() {
        try {
            if (out != null) out.close();
            out = new FileOutputStream(tmpFile()); size = 0; return true;
        } catch (Exception e) { out = null; return false; }
    }
    synchronized boolean fileWrite(String b64) {
        if (out == null || b64 == null || b64.length() > (4 << 20)) return false;
        try {
            byte[] b = Base64.decode(b64, Base64.DEFAULT);
            size += b.length;
            if (size > MAX_FILE) { fileAbort(); return false; }
            out.write(b); return true;
        } catch (Exception e) { fileAbort(); return false; }
    }
    synchronized boolean fileClose() {
        if (out == null) return false;
        try { out.close(); out = null; return true; } catch (Exception e) { fileAbort(); return false; }
    }
    synchronized void fileAbort() {
        try { if (out != null) out.close(); } catch (Exception ignored) { }
        out = null; tmpFile().delete();
    }
    boolean copyTo(Uri dest) {
        try (InputStream in = new FileInputStream(tmpFile()); OutputStream o = getContentResolver().openOutputStream(dest, "wt")) {
            if (o == null) return false;
            byte[] buf = new byte[1 << 16]; int n;
            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
            return true;
        } catch (Exception e) { return false; }
    }
    /** 안드로이드 10부터는 권한 없이 갤러리(사진 > 토리)에, 그 아래는 저장할 곳을 고르게 해요 */
    void imageSave(String name) {
        String n = name != null && name.matches("tori-[0-9-]{7,10}\\.png") ? name : "tori.png";
        if (Build.VERSION.SDK_INT < 29) { askSave("image", "image/png", n); return; }
        if (!fileClose()) { saved("image", -1); return; }
        io.execute(() -> {
            Uri u = null; boolean ok = false;
            try {
                ContentValues v = new ContentValues();
                v.put(MediaStore.Images.Media.DISPLAY_NAME, n);
                v.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                v.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/토리");
                v.put(MediaStore.Images.Media.IS_PENDING, 1);
                u = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                if (u != null && copyTo(u)) {
                    ContentValues d = new ContentValues();
                    d.put(MediaStore.Images.Media.IS_PENDING, 0);
                    ok = getContentResolver().update(u, d, null, null) > 0;
                }
            } catch (Exception ignored) { }
            if (!ok && u != null) try { getContentResolver().delete(u, null, null); } catch (Exception ignored) { }
            tmpFile().delete();
            saved("image", ok ? 1 : -1);
        });
    }
    void askSave(String kind, String type, String name) {
        if (!fileClose()) { saved(kind, -1); return; }
        saveKind = kind;
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType(type);
        i.putExtra(Intent.EXTRA_TITLE, name);
        try { startActivityForResult(i, REQ_SAVE); } catch (Exception e) { saveKind = ""; tmpFile().delete(); saved(kind, -1); }
    }

    /** 위쪽 상태 표시줄 색을 화면과 맞춰요 */
    void bar(String color, boolean light) {
        if (color == null || !color.matches("#[0-9A-Fa-f]{6}")) return;
        Window w = getWindow();
        w.setStatusBarColor(Color.parseColor(color));
        View d = w.getDecorView();
        int f = d.getSystemUiVisibility();
        d.setSystemUiVisibility(light ? f | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR : f & ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
    }

    // 새 버전은 브라우저로 받아요 (앱 안에서 바로 설치하는 기능은 넣지 않아요)

    // ---------- 웹 화면에서 부르는 기능 ----------
    class Bridge {
        @JavascriptInterface public boolean isApp() { return true; }
        /** 웹이 오늘 기분·일기 상태를 알려 주면 홈 화면 위젯에 그대로 보여 준다. */
        @JavascriptInterface public void widgetSync(String day, String mood, boolean wrote) {
            if (day != null && day.length() > 12) day = day.substring(0, 12);
            if (mood != null && mood.length() > 8) mood = mood.substring(0, 8);
            ToriWidget.push(MainActivity.this, day, mood, wrote);
        }
        /** 위젯에서 기분을 눌러 앱이 열렸으면 그 기분을 한 번만 돌려준다. */
        @JavascriptInterface public String takeWidgetMood() {
            String m = pendingMood; pendingMood = null; return m == null ? "" : m;
        }
        @JavascriptInterface public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
        }
        @JavascriptInterface public void openUrl(String url) { runOnUiThread(() -> openExternal(url)); }
        @JavascriptInterface public void updateInBrowser() { runOnUiThread(() -> openExternal("https://github.com/" + REPO + "/releases/latest/download/tori.apk")); }
        @JavascriptInterface public boolean fileStart() { return MainActivity.this.fileStart(); }
        @JavascriptInterface public boolean fileWrite(String b64) { return MainActivity.this.fileWrite(b64); }
        @JavascriptInterface public void fileAbort() { MainActivity.this.fileAbort(); }
        @JavascriptInterface public void imageSave(String name) { runOnUiThread(() -> MainActivity.this.imageSave(name)); }
        @JavascriptInterface public void backupSave(String name) {
            String n = name != null && name.matches("tori-[0-9-]{4,10}\\.tori") ? name : "tori-backup.tori";
            runOnUiThread(() -> askSave("backup", "application/octet-stream", n));
        }
        @JavascriptInterface public void bar(String color, boolean light) { runOnUiThread(() -> MainActivity.this.bar(color, light)); }
    }
}
