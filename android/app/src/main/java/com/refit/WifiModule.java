package com.refit;;

import android.content.Context;
import android.content.Intent;
import android.net.wifi.WifiManager;
import android.os.Build;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class WifiModule extends ReactContextBaseJavaModule {
    private final Context context;

    public WifiModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext.getApplicationContext();
    }

    @Override
    public String getName() {
        return "WifiModule";
    }

    @ReactMethod
    public void checkWifi(Promise promise) {

            WifiManager wifiManager = (WifiManager) context.getApplicationContext().getSystemService(Context.WIFI_SERVICE);

             if (wifiManager != null) {

                if (wifiManager.isWifiEnabled()) {
                    promise.resolve(true);
                    
                } else {

                    if (Build.VERSION.SDK_INT <= Build.VERSION_CODES.P) {
                        wifiManager.setWifiEnabled(true);
                        if (wifiManager.isWifiEnabled()) {
                            promise.resolve(true);
                        }else{
                            context.startActivity(new Intent(android.provider.Settings.ACTION_WIRELESS_SETTINGS).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                            promise.reject(new Exception("turnon_manually"));
                        }

                    }else{

                        context.startActivity(new Intent(android.provider.Settings.ACTION_WIRELESS_SETTINGS).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                        promise.reject(new Exception("turnon_manually"));
                                       
                    }
                    
                }                

            }else {
                promise.reject(new Exception("not_supported"));
            }
    }
}

/*
Note :- Do not forget to add this permission

<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>
 <uses-permission android:name="android.permission.CHANGE_WIFI_STATE"/>
 */
