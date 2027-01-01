package com.maqam.academy;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.provider.Settings;
import android.os.PowerManager;
import android.webkit.JavascriptInterface;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.PermissionRequest;
import android.webkit.ServiceWorkerController;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.graphics.Color;
import android.view.Gravity;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.content.res.ColorStateList;

public class MainActivity extends Activity {
    private static final int AUDIO_PERMISSION_REQUEST = 701;
    private static final int FILE_CHOOSER_REQUEST = 702;
    private static final String HOME_URL = "https://mo775kk.github.io/Maqam-Academy/";
    private WebView webView;
    private PermissionRequest pendingWebPermission;
    private android.webkit.ValueCallback<Uri[]> fileCallback;
    private FrameLayout root;
    private View errorPanel;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(7, 59, 50));
        getWindow().setNavigationBarColor(Color.rgb(7, 59, 50));
        buildWebApp();
        if (state != null) {
            webView.restoreState(state);
        } else {
            webView.loadUrl(HOME_URL);
        }
    }

    private void buildWebApp() {
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(248, 247, 241));
        webView = new WebView(this);
        webView.addJavascriptInterface(new AcademyNativeBridge(), "MaqamNative");
        webView.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.setSafeBrowsingEnabled(true);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            ServiceWorkerController.getInstance().getServiceWorkerWebSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
        }

        webView.setWebViewClient(new WebViewClient() {
            @Override public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
                if (errorPanel != null) { root.removeView(errorPanel); errorPanel = null; }
                super.onPageStarted(view, url, favicon);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String host = uri.getHost() == null ? "" : uri.getHost();
                if ("mo775kk.github.io".equalsIgnoreCase(host)) return false;
                if ("alquran.cloud".equalsIgnoreCase(host)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (Exception ignored) {}
                return true;
            }
            @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) showLoadError();
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> handleWebPermission(request));
            }
            @Override public boolean onShowFileChooser(WebView view,
                    android.webkit.ValueCallback<Uri[]> callback,
                    android.webkit.WebChromeClient.FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent intent;
                try {
                    intent = params.createIntent();
                    startActivityForResult(intent, FILE_CHOOSER_REQUEST);
                    return true;
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
            }
        });

        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);
    }


    private boolean isTrustedAcademyPage() {
        if (webView == null || webView.getUrl() == null) return false;
        try {
            Uri current = Uri.parse(webView.getUrl());
            String path = current.getPath() == null ? "" : current.getPath();
            return "https".equalsIgnoreCase(current.getScheme())
                    && "mo775kk.github.io".equalsIgnoreCase(current.getHost())
                    && path.startsWith("/Maqam-Academy/");
        } catch (Exception ignored) {
            return false;
        }
    }

    private final class AcademyNativeBridge {
        @JavascriptInterface
        public boolean isBatteryOptimizationIgnored() {
            if (!isTrustedAcademyPage()) return false;
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
            try {
                PowerManager power = (PowerManager) getSystemService(POWER_SERVICE);
                return power != null && power.isIgnoringBatteryOptimizations(getPackageName());
            } catch (Exception ignored) {
                return false;
            }
        }

        @JavascriptInterface
        public void openBatterySettings() {
            if (!isTrustedAcademyPage()) return;
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                    startActivity(intent);
                } catch (Exception firstError) {
                    try {
                        Intent fallback = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                                Uri.parse("package:" + getPackageName()));
                        startActivity(fallback);
                    } catch (Exception ignored) { }
                }
            });
        }

        @JavascriptInterface
        public void openNotificationSettings() {
            if (!isTrustedAcademyPage()) return;
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                    intent.putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                    startActivity(intent);
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface
        public boolean isNativeApp() {
            return isTrustedAcademyPage();
        }

        @JavascriptInterface
        public boolean hasNotificationPermission() {
            if (!isTrustedAcademyPage()) return false;
            return Build.VERSION.SDK_INT < 33
                    || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        }

        @JavascriptInterface
        public void requestNotificationPermission() {
            if (!isTrustedAcademyPage() || Build.VERSION.SDK_INT < 33) return;
            runOnUiThread(() -> {
                if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 703);
                }
            });
        }

        @JavascriptInterface
        public boolean hasExactAlarmPermission() {
            if (!isTrustedAcademyPage()) return false;
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return true;
            android.app.AlarmManager alarm = (android.app.AlarmManager) getSystemService(ALARM_SERVICE);
            return alarm != null && alarm.canScheduleExactAlarms();
        }

        @JavascriptInterface
        public void openExactAlarmSettings() {
            if (!isTrustedAcademyPage()) return;
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                            Uri.parse("package:" + getPackageName()));
                    startActivity(intent);
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface
        public boolean schedulePrayerAlarms(String scheduleJson) {
            if (!isTrustedAcademyPage() || scheduleJson == null || scheduleJson.length() > 20000) return false;
            PrayerAlarmScheduler.schedule(MainActivity.this, scheduleJson);
            return true;
        }
    }

    private void handleWebPermission(PermissionRequest request) {
        // Grant microphone access only to the academy's own HTTPS origin.
        // A page loaded from an unexpected origin must never inherit app-level audio permission.
        Uri origin = request.getOrigin();
        boolean trustedOrigin = origin != null
                && "https".equalsIgnoreCase(origin.getScheme())
                && "mo775kk.github.io".equalsIgnoreCase(origin.getHost());
        if (!trustedOrigin) {
            request.deny();
            return;
        }

        boolean wantsAudio = false;
        for (String resource : request.getResources()) {
            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) wantsAudio = true;
        }
        if (!wantsAudio || request.getResources().length != 1) {
            request.deny();
            return;
        }
        if (Build.VERSION.SDK_INT < 23 ||
                checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            return;
        }
        pendingWebPermission = request;
        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, AUDIO_PERMISSION_REQUEST);
    }

    @Override public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode == AUDIO_PERMISSION_REQUEST && pendingWebPermission != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
                pendingWebPermission.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            } else {
                pendingWebPermission.deny();
            }
            pendingWebPermission = null;
        }
    }

    private void showLoadError() {
        if (root == null || isFinishing() || errorPanel != null) return;
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setGravity(Gravity.CENTER);
        panel.setPadding(28, 28, 28, 28);
        panel.setBackgroundColor(Color.rgb(248, 247, 241));
        TextView title = new TextView(this);
        title.setText("تعذر الاتصال بالأكاديمية");
        title.setTextColor(Color.rgb(7, 59, 50));
        title.setTextSize(21);
        title.setGravity(Gravity.CENTER);
        panel.addView(title);
        TextView detail = new TextView(this);
        detail.setText("تحقق من اتصال الإنترنت ثم أعد المحاولة. إذا سبق تنزيل المحتوى، افتح التطبيق مرة أخرى لاستخدام الصفحات المتاحة دون اتصال.");
        detail.setTextColor(Color.DKGRAY);
        detail.setTextSize(15);
        detail.setGravity(Gravity.CENTER);
        detail.setPadding(0, 14, 0, 20);
        panel.addView(detail);
        Button retry = new Button(this);
        retry.setText("إعادة المحاولة");
        retry.setTextColor(Color.WHITE);
        retry.setBackgroundTintList(ColorStateList.valueOf(Color.rgb(7, 59, 50)));
        retry.setOnClickListener(v -> webView.loadUrl(HOME_URL));
        panel.addView(retry);
        errorPanel = panel;
        root.addView(panel, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQUEST && fileCallback != null) {
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null) {
                Uri uri = data.getData();
                if (uri != null) result = new Uri[]{uri};
            }
            fileCallback.onReceiveValue(result);
            fileCallback = null;
        }
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override protected void onDestroy() {
        if (pendingWebPermission != null) pendingWebPermission.deny();
        if (fileCallback != null) fileCallback.onReceiveValue(null);
        if (webView != null) {
            webView.stopLoading();
            webView.setWebChromeClient(null);
            webView.setWebViewClient(null);
            webView.destroy();
        }
        super.onDestroy();
    }
}