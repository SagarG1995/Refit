package com.refit;

import android.annotation.SuppressLint;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothManager;
import android.content.Context;
import android.os.Build;
import android.util.Log;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class BluetoothModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext context;

    public BluetoothModule(ReactApplicationContext context) {
        super(context);
        this.context = context;
    }

    @Override
    public String getName() {
        return "BluetoothModule";
    }

    @SuppressLint("MissingPermission")
    @ReactMethod
    public void checkBluetooth(Promise promise) {
        try {
            BluetoothManager manager = (BluetoothManager) context.getSystemService(Context.BLUETOOTH_SERVICE);
            if (manager == null) {
                promise.reject(new Exception("not_supported"));
            } else {
                BluetoothAdapter adapter = manager.getAdapter();
                if (adapter == null) {
                    promise.reject(new Exception("not_supported"));
                } else if (adapter.isEnabled()) {
                    promise.resolve(true);
                } else {
                    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
                        adapter.enable();
                        Thread.sleep(2000);
                        if (adapter.isEnabled()) {
                            adapter.disable();
                            promise.resolve(true);
                        } else {
                            adapter.disable();
                            promise.resolve(false);
                        }
                    } else {
                        promise.reject(new Exception("turnon_manually"));
                    }
                }
            }
        } catch (Exception e) {
            // Log.d("Blue", "checkBluetooth: " + e.getMessage());
            promise.reject(new Exception("Cannot access Bluetooth. Make sure you have given permission to the app."));
        }
    }
}


/*
NOTE :- Do not forget to add this permission
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT"/>

 */
