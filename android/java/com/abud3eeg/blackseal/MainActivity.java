package com.abud3eeg.blackseal;
import android.app.Activity;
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
    setContentView(w);
    w.loadUrl("file:///android_asset/index.html");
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
