package com.refit;

import android.provider.Settings;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class BrightnessModule extends ReactContextBaseJavaModule {
    @NonNull
    @Override
    public String getName() {
        return "BrightnessModule";
    }

    private final ReactContext context;
    private int brightnessLevel;
    public BrightnessModule(ReactContext reactContext){
        this.context = reactContext;
        try {
            Settings.System.putInt(
                    context.getContentResolver(),
                    Settings.System.SCREEN_BRIGHTNESS_MODE,
                    Settings.System.SCREEN_BRIGHTNESS_MODE_MANUAL);
            brightnessLevel = Settings.System.getInt(context.getContentResolver(),Settings.System.SCREEN_BRIGHTNESS);
        }catch (Exception e){
            brightnessLevel = 255;
            e.printStackTrace();
        }

    }

//    public void increaseBrightness(Promise promise){
//        if (brightnessLevel <= 245){
//            brightnessLevel += 10;
//            changeBrightness(brightnessLevel,context);
//            promise.resolve("done");
//        }else{
//            promise.reject(new Exception("brightness is brightest"));
//        }
//    }
//    public void decreaseBrightness(Promise promise){
//        if (brightnessLevel >= 11){
//            brightnessLevel -= 10;
//            changeBrightness(brightnessLevel,context);
//            promise.resolve("done");
//        }else{
//            promise.reject(new Exception("brightness is lowest"));
//        }
//    }

    @ReactMethod
    public void setBrightness(int level,Promise promise){
        // if (brightnessLevel <= 245 && brightnessLevel >= 11){
        //     brightnessLevel += level;
            changeBrightness(level,context);
            promise.resolve("done");
        // }else{
        //     promise.reject(new Exception("can not change brightness"));
        // }
    }

    private void changeBrightness(int value,ReactContext context){
        Settings.System.putInt(
                context.getContentResolver(),
                Settings.System.SCREEN_BRIGHTNESS_MODE,
                Settings.System.SCREEN_BRIGHTNESS_MODE_MANUAL
        );
        Settings.System.putInt(
                context.getContentResolver(),
                Settings.System.SCREEN_BRIGHTNESS, value
        );
    }
}


/*

NOTE :- Do not forget to add this permission :-

<uses-permission android:name="android.permission.WRITE_SETTINGS"
        tools:ignore="ProtectedPermissions" />
 */
