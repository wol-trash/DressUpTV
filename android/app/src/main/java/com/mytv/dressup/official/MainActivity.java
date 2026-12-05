package com.mytv.dressup.official;

import android.content.Context;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.inputmethod.InputMethodManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

/**
 * 遥控器按键桥接 + 系统输入法协作 + 返回键拦截。
 *
 * 1. 默认：拦截 D-pad 与 OK 键，转为浏览器 KeyboardEvent 发给 WebView（供自建焦点引擎使用）。
 * 2. 输入模式：网页输入框获得焦点时，通过 AndroidNative.setInputMode(true) 关闭拦截，
 *    让系统软键盘正常接收方向键与输入；键盘关闭（失焦）时交还焦点给虚拟键盘区。
 * 3. 返回键防误触：拦截 KEYCODE_BACK / KEYCODE_ESCAPE，不直接退出，
 *    改为调用 JS window.showExitConfirm() 弹出「退出确认弹窗」（默认焦点在取消）。
 *    弹窗内选「确认退出」时由 JS 调 AndroidNative.requestExit() 才真正 finish。
 */
public class MainActivity extends BridgeActivity {

    private volatile boolean inputMode = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WebView webView = getBridge().getWebView();
        if (webView != null) {
            webView.addJavascriptInterface(new NativeBridge(), "AndroidNative");
        }
    }

    /** 提供给网页调用的原生能力 */
    public class NativeBridge {
        @JavascriptInterface
        public void setInputMode(boolean on) {
            inputMode = on;
        }

        @JavascriptInterface
        public void showKeyboard() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    InputMethodManager imm = (InputMethodManager)
                            getSystemService(Context.INPUT_METHOD_SERVICE);
                    if (imm == null) return;
                    WebView wv = getBridge().getWebView();
                    View target = getCurrentFocus();
                    if (target == null) target = wv;
                    if (target != null) {
                        target.requestFocus();
                        imm.showSoftInput(target, InputMethodManager.SHOW_IMPLICIT);
                    }
                }
            });
        }

        /** JS 侧「确认退出」按钮调用，才真正关闭应用 */
        @JavascriptInterface
        public void requestExit() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    finish();
                }
            });
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        // ===== 返回键 / ESC 防误触拦截（任何情况下都不直接退出） =====
        if (event.getKeyCode() == KeyEvent.KEYCODE_BACK
                || event.getKeyCode() == KeyEvent.KEYCODE_ESCAPE) {
            if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) {
                final WebView wv = getBridge().getWebView();
                if (wv != null) {
                    // 弹出 JS 退出确认弹窗（默认焦点在「取消」），不 finish
                    wv.evaluateJavascript("window.showExitConfirm && window.showExitConfirm();", null);
                }
            }
            return true; // 消费按键，阻止系统默认退出
        }

        // 系统软键盘接管期间，不拦截方向键与 OK 键（让输入法接收）
        if (inputMode) {
            return super.dispatchKeyEvent(event);
        }

        String webKey = null;
        switch (event.getKeyCode()) {
            case KeyEvent.KEYCODE_DPAD_UP:    webKey = "ArrowUp";    break;
            case KeyEvent.KEYCODE_DPAD_DOWN:  webKey = "ArrowDown";  break;
            case KeyEvent.KEYCODE_DPAD_LEFT:  webKey = "ArrowLeft";  break;
            case KeyEvent.KEYCODE_DPAD_RIGHT: webKey = "ArrowRight"; break;
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER:
            case KeyEvent.KEYCODE_NUMPAD_ENTER:
                webKey = "Enter";
                break;
        }

        if (webKey == null) {
            return super.dispatchKeyEvent(event);
        }

        if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) {
            final String key = webKey;
            WebView wv = getBridge().getWebView();
            if (wv != null) {
                wv.evaluateJavascript(
                    "document.dispatchEvent(new KeyboardEvent('keydown',{key:'" + key
                        + "',bubbles:true,cancelable:true}));", null);
            }
        }
        return true;
    }
}
