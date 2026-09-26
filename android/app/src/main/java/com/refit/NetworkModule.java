package com.modules.new_modules.java_modules;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
//import androidx.core.content.ContextCompat.startActivity;
import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;



/*
    NOTE :- Do not forget to add this permission

    <uses-permission android:name="android.permission.CALL_PHONE" />

 */
public class NetworkModule extends ReactContextBaseJavaModule {
    @NonNull
    @Override
    public String getName() {
        return "NetworkModule";
    }
    Context context;

    NetworkModule(Context context){
        this.context = context;
    }

    @ReactMethod
    public void checkNetwork(final Promise promise) {
        try {
            Intent intent = new Intent(Intent.ACTION_CALL, Uri.parse("tel:" + "198"));
            context.startActivity( intent, null);
            promise.resolve("called");
        } catch (Exception e) {
            promise.reject(e);
        }
    }

}
