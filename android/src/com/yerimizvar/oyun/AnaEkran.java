package com.yerimizvar.oyun;

import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** Oyunu tam ekranda açar. Oyunun kendisi assets/oyun.html dosyasıdır. */
public class AnaEkran extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Window w = getWindow();
        w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) { // kamera çentiğinin yanını da kullan
            try {
                WindowManager.LayoutParams p = w.getAttributes();
                WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
                w.setAttributes(p);
            } catch (Exception e) { /* olmazsa çentiğin altından başlar */ }
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(29, 36, 32));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true); // kayıt
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        setContentView(web);
        web.loadUrl("file:///android_asset/oyun.html");
    }

    private void tamEkran() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    public void onWindowFocusChanged(boolean acik) {
        super.onWindowFocusChanged(acik);
        if (acik) tamEkran();
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onDestroy() { web.destroy(); super.onDestroy(); }

    /** Geri tuşu önce oyunu durdurur; oyunun yapacağı bir şey yoksa uygulama arkaya gider. */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.YV && YV.oyun && YV.oyun.geri())", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String sonuc) { if (!"true".equals(sonuc)) moveTaskToBack(true); }
        });
    }
}
