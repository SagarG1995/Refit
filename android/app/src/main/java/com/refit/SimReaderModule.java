package com.refit;

import android.content.Context;
import android.os.Build;
import android.telephony.TelephonyManager;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class SimReaderModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext context;

    public SimReaderModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext;
    }

    @Override
    public String getName() {
        return "SimReaderModule";
    }

    @ReactMethod
    public void getSim1Status(Promise promise) {
        try {
            TelephonyManager telMgr = (TelephonyManager) context.getSystemService(Context.TELEPHONY_SERVICE);
            int simState;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                simState = telMgr.getSimState(0);
            } else {
                simState = telMgr.getSimState();
            }
            if (simState == TelephonyManager.SIM_STATE_READY) {
                promise.resolve(true);
            } else {
                promise.reject(new Exception("Sim not detected."));
            }
        } catch (Exception e) {
            promise.reject(new Exception("Unexpected error occurred."));
        }
    }

    @ReactMethod
    public void getSim2Status(Promise promise) {
        try {
            TelephonyManager telMgr = (TelephonyManager) context.getSystemService(Context.TELEPHONY_SERVICE);
            int simState;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                simState = telMgr.getSimState(1);
            } else {
                simState = telMgr.getSimState();
            }
            if (simState == TelephonyManager.SIM_STATE_READY) {
                promise.resolve(true);
            } else {
                promise.reject(new Exception("Sim not detected."));
            }
        } catch (Exception e) {
            promise.reject(new Exception("Unexpected error occurred."));
        }
    }
}

