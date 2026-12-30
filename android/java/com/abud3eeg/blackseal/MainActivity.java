package com.abud3eeg.blackseal;
import android.app.Activity;
import android.app.PendingIntent;
import android.content.pm.PackageInstaller;
import android.os.Build;
import android.webkit.JavascriptInterface;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import android.content.Intent;
import android.net.Uri;
import android.webkit.WebViewClient;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
public class MainActivity extends Activity {
  private WebView w;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    w = new WebView(this);
    w.setBackgroundColor(Color.rgb(15, 29, 31));
    w.setOverScrollMode(View.OVER_SCROLL_NEVER);
    w.setVerticalScrollBarEnabled(false);
    w.setHapticFeedbackEnabled(false);
    w.setLongClickable(true);
    w.setOnLongClickListener(new View.OnLongClickListener() { @Override public boolean onLongClick(View v) { return true; } });
    WebSettings s = w.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100);
    s.setSupportZoom(false);
    w.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
        if (url.startsWith("http")) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) {} return true; }
        return false;
      }
    });
    w.addJavascriptInterface(new Bridge(), "Native");
    setContentView(w);
    w.loadUrl("file:///android_asset/index.html");
  }
  class Bridge { @JavascriptInterface public void update(final String url) { startUpdate(url); }
    @JavascriptInterface public void copy(final String t) { runOnUiThread(new Runnable() { public void run() { try { android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE); cm.setPrimaryClip(android.content.ClipData.newPlainText("blackseal", t)); } catch (Throwable e) {} } }); } }
  private void js(final String s) { runOnUiThread(new Runnable() { public void run() { try { w.evaluateJavascript(s, null); } catch (Throwable e) {} } }); }
  private static final String ACT_INSTALL = "com.abud3eeg.blackseal.INSTALL";
  /* ينزّل ملف التحديث داخل اللعبة ثم يسلّمه لمثبّت النظام */
  private void startUpdate(final String url) {
    if (!url.startsWith("https://github.com/uloveme53-sketch/black-seal/")) { js("onUpd(-1)"); return; }
    new Thread(new Runnable() { public void run() {
      PackageInstaller.Session ses = null;
      try {
        HttpURLConnection con = (HttpURLConnection) new URL(url).openConnection();
        con.setInstanceFollowRedirects(true); con.setConnectTimeout(15000); con.setReadTimeout(30000);
        con.setRequestProperty("Accept-Encoding", "identity");
        int code = con.getResponseCode(); if (code != 200) throw new Exception("http " + code);
        long total = con.getContentLength();
        PackageInstaller pi = getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        sp.setAppPackageName(getPackageName());
        ses = pi.openSession(pi.createSession(sp));
        InputStream in = con.getInputStream();
        OutputStream out = ses.openWrite("base.apk", 0, total > 0 ? total : -1);
        byte[] buf = new byte[65536]; long done = 0; int n, last = -1;
        while ((n = in.read(buf)) > 0) { out.write(buf, 0, n); done += n; if (total > 0) { int p = (int) (done * 99 / total); if (p != last) { last = p; js("onUpd(" + p + ")"); } } }
        ses.fsync(out); out.close(); in.close();
        if (done < 1000000) throw new Exception("short");
        Intent it = new Intent(MainActivity.this, MainActivity.class).setAction(ACT_INSTALL);
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? 0x02000000 : 0);
        PendingIntent pe = PendingIntent.getActivity(MainActivity.this, 7, it, fl);
        js("onUpd(100)");
        ses.commit(pe.getIntentSender()); ses.close();
      } catch (Throwable e) { if (ses != null) try { ses.abandon(); } catch (Throwable x) {} js("onUpd(-1)"); }
    } }).start();
  }
  @Override protected void onNewIntent(Intent in) {
    super.onNewIntent(in);
    if (!ACT_INSTALL.equals(in.getAction())) return;
    int st = in.getIntExtra(PackageInstaller.EXTRA_STATUS, -99);
    if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) { try { startActivity((Intent) in.getParcelableExtra(Intent.EXTRA_INTENT)); } catch (Throwable e) { js("onUpd(-1)"); } }
    else if (st != PackageInstaller.STATUS_SUCCESS) js("onUpd(-2)");
  }
  private void immersive() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
      | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
  @Override public void onBackPressed() {
    w.evaluateJavascript("window.onBack?window.onBack():false", new ValueCallback<String>() {
      @Override public void onReceiveValue(String r) { if (!"true".equals(r)) finish(); }
    });
  }
  @Override protected void onPause() { w.evaluateJavascript("window.onHide&&onHide()", null); super.onPause(); w.onPause(); }
  @Override protected void onResume() { super.onResume(); w.onResume(); w.evaluateJavascript("window.onShow&&onShow()", null); }
  @Override protected void onDestroy() { w.destroy(); super.onDestroy(); }
}
