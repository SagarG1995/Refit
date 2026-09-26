package com.refit;

import android.content.Context;
import android.os.Build;
import android.os.CombinedVibration;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class VibratorModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext context;

    public VibratorModule(ReactApplicationContext context) {
        this.context = context;
    }

    @Override
    public String getName() {
        return "VibratorModuleKT";
    }

    //    @ReactMethod
//    public void vibrate(int times) {
//        Vibrator vibrator = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
//        if (vibrator == null) {
//            return;
//        }
//
//        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
//            VibratorManager vibratorManager = (VibratorManager) context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
//            if (vibratorManager != null) {
//                vibratorManager.vibrate(CombinedVibration.createParallel(VibrationEffect.createPredefined(times)));
//            }
//        } else {
//            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
//                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
//                    vibrator.vibrate(VibrationEffect.createPredefined(times));
//                }
//            } else {
//                vibrator.vibrate(500);
//            }
//        }
//    }
    @ReactMethod
    public void doVibrate(Promise promise) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            VibratorManager vibrator = (VibratorManager) context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
            vibrator.vibrate(CombinedVibration.createParallel(VibrationEffect.createOneShot(5000L, VibrationEffect.DEFAULT_AMPLITUDE)));
            promise.resolve("done");

        } else {
            Vibrator vibrator = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vibrator.vibrate(VibrationEffect.createOneShot(5000L, VibrationEffect.DEFAULT_AMPLITUDE));
                promise.resolve("done");
            } else {
                vibrator.vibrate(5000L);
                promise.resolve("done");
            }
        }
    }
}

