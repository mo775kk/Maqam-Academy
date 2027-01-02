package com.maqam.academy;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.util.Log;
import org.json.JSONArray;
import org.json.JSONObject;

public final class PrayerAlarmScheduler {
    private static final String TAG = "MaqamPrayerAlarm";
    private static final String PREFS = "maqam_prayer_alerts";
    private static final String KEY = "schedule_json";

    private PrayerAlarmScheduler() {}

    public static void schedule(Context context, String json) {
        if (json == null || json.length() > 20000) return;
        try {
            JSONArray entries = new JSONArray(json);
            context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                    .edit().putString(KEY, json).apply();
            AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (manager == null) return;
            for (int i = 0; i < entries.length(); i++) {
                JSONObject item = entries.optJSONObject(i);
                if (item == null) continue;
                String name = item.optString("name", "").trim();
                String key = item.optString("key", "").trim();
                long when = item.optLong("time", 0L);
                if (name.isEmpty() || key.isEmpty() || when <= System.currentTimeMillis()) continue;
                int requestCode = key.hashCode();
                Intent intent = new Intent(context, PrayerAlarmReceiver.class);
                intent.setAction("com.maqam.academy.PRAYER_ALERT." + key);
                intent.putExtra("prayer_name", name);
                intent.putExtra("prayer_key", key);
                intent.putExtra("scheduled_at", when);
                intent.putExtra("repeat_adhan", item.optBoolean("repeat", false));
                PendingIntent pending = PendingIntent.getBroadcast(context, requestCode, intent,
                        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !manager.canScheduleExactAlarms()) {
                    manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pending);
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pending);
                } else {
                    manager.setExact(AlarmManager.RTC_WAKEUP, when, pending);
                }
            }
        } catch (Exception error) {
            Log.e(TAG, "Unable to schedule prayer alerts", error);
        }
    }

    public static void rescheduleStored(Context context) {
        String json = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, "[]");
        schedule(context, json);
    }
}