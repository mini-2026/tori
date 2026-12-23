package io.github.mini2026.tori;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

/**
 * 홈 화면 위젯. 오늘 기분을 바로 누르고, 누르면 그 기분을 가진 채 앱이 열려요.
 * 위젯은 앱이 남겨 둔 값(기분·일기 썼는지)만 읽고, 일기 내용은 읽지 않아요.
 */
public class ToriWidget extends AppWidgetProvider {

    static final String PREFS = "tori_widget";
    static final String KEY_MOOD = "mood";   // 오늘 고른 기분 (없으면 빈 글자)
    static final String KEY_WROTE = "wrote"; // 오늘 일기를 썼는지
    static final String KEY_DAY = "day";     // 위 값이 어느 날 것인지 (yyyy-MM-dd)
    static final String EXTRA_MOOD = "io.github.mini2026.tori.MOOD";

    private static final String[] MOODS = { "신나요", "좋아요", "보통", "슬퍼요", "화나요" };
    private static final int[] MOOD_IDS = { R.id.m0, R.id.m1, R.id.m2, R.id.m3, R.id.m4 };

    /** 앱이 기분·일기 상태를 남기고 위젯을 새로 그리게 한다. */
    static void push(Context ctx, String day, String mood, boolean wrote) {
        SharedPreferences.Editor e = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit();
        e.putString(KEY_DAY, day == null ? "" : day);
        e.putString(KEY_MOOD, mood == null ? "" : mood);
        e.putBoolean(KEY_WROTE, wrote);
        e.apply();
        refresh(ctx);
    }

    static void refresh(Context ctx) {
        AppWidgetManager m = AppWidgetManager.getInstance(ctx);
        ComponentName cn = new ComponentName(ctx, ToriWidget.class);
        int[] ids = m.getAppWidgetIds(cn);
        if (ids == null || ids.length == 0) return;
        for (int id : ids) draw(ctx, m, id);
    }

    private static String today() {
        java.util.Calendar c = java.util.Calendar.getInstance();
        return String.format(java.util.Locale.US, "%04d-%02d-%02d",
                c.get(java.util.Calendar.YEAR), c.get(java.util.Calendar.MONTH) + 1, c.get(java.util.Calendar.DAY_OF_MONTH));
    }

    private static void draw(Context ctx, AppWidgetManager m, int id) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget);
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        boolean sameDay = today().equals(p.getString(KEY_DAY, ""));
        String mood = sameDay ? p.getString(KEY_MOOD, "") : "";
        boolean wrote = sameDay && p.getBoolean(KEY_WROTE, false);

        v.setTextViewText(R.id.title, wrote ? "오늘 일기를 썼어요" : "오늘 기분은 어땠어요?");

        for (int i = 0; i < MOOD_IDS.length; i++) {
            boolean on = MOODS[i].equals(mood);
            v.setInt(MOOD_IDS[i], "setBackgroundResource", on ? R.drawable.widget_mood_on : R.drawable.widget_mood);
            v.setOnClickPendingIntent(MOOD_IDS[i], openApp(ctx, MOODS[i], i + 1));
        }
        v.setOnClickPendingIntent(R.id.open, openApp(ctx, "", 0));
        v.setTextViewText(R.id.open, wrote ? "일기 보기" : "오늘 쓰기");
        m.updateAppWidget(id, v);
    }

    /** 위젯을 누르면 앱이 열린다. 기분을 눌렀으면 그 기분을 앱에 넘긴다. */
    private static PendingIntent openApp(Context ctx, String mood, int code) {
        Intent i = new Intent(ctx, MainActivity.class);
        i.setAction(Intent.ACTION_MAIN);
        i.addCategory(Intent.CATEGORY_LAUNCHER);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        if (mood != null && mood.length() > 0) i.putExtra(EXTRA_MOOD, mood);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (android.os.Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getActivity(ctx, code, i, flags);
    }

    @Override
    public void onUpdate(Context ctx, AppWidgetManager m, int[] ids) {
        for (int id : ids) draw(ctx, m, id);
    }
}
