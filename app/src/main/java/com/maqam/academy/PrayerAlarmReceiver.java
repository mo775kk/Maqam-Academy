package com.maqam.academy;
import android.app.Notification;import android.app.NotificationChannel;import android.app.NotificationManager;import android.app.PendingIntent;import android.content.BroadcastReceiver;import android.content.Context;import android.content.Intent;import android.os.Build;
public class PrayerAlarmReceiver extends BroadcastReceiver{
private static final String CHANNEL_ID="maqam_prayer_alerts_v2";
@Override public void onReceive(Context context,Intent intent){
String name=intent==null?"الصلاة":intent.getStringExtra("prayer_name");if(name==null||name.trim().isEmpty())name="الصلاة";
String key=intent==null?name:intent.getStringExtra("prayer_key");if(key==null||key.trim().isEmpty())key=name;
boolean repeat=intent!=null&&intent.getBooleanExtra("repeat_adhan",false);
Intent playback=new Intent(context,PrayerAdhanService.class);playback.putExtra("prayer_name",name);playback.putExtra("repeat_adhan",repeat);
try{if(Build.VERSION.SDK_INT>=Build.VERSION_CODES.O)context.startForegroundService(playback);else context.startService(playback);}catch(Exception ignored){}
NotificationManager manager=(NotificationManager)context.getSystemService(Context.NOTIFICATION_SERVICE);if(manager==null)return;
if(Build.VERSION.SDK_INT>=Build.VERSION_CODES.O){NotificationChannel channel=new NotificationChannel(CHANNEL_ID,"تنبيهات مواقيت الصلاة",NotificationManager.IMPORTANCE_HIGH);channel.setDescription("تنبيه عند دخول وقت الصلاة مع تشغيل الأذان الصوتي عند سماح النظام");channel.setSound(null,null);channel.enableVibration(true);manager.createNotificationChannel(channel);}
Intent open=new Intent(context,MainActivity.class);open.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
PendingIntent tap=PendingIntent.getActivity(context,8101,open,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
Notification notification=new Notification.Builder(context,CHANNEL_ID).setSmallIcon(android.R.drawable.ic_lock_idle_alarm).setContentTitle("حان وقت صلاة "+name).setContentText("حيّ على الصلاة — أكاديمية مقام").setCategory(Notification.CATEGORY_ALARM).setPriority(Notification.PRIORITY_MAX).setAutoCancel(true).setContentIntent(tap).setVisibility(Notification.VISIBILITY_PUBLIC).build();
manager.notify(key.hashCode(),notification);
}}
