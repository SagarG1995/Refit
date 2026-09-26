package com.refit;;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorManager;
import android.hardware.SensorEventListener;
import androidx.annotation.NonNull;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class ProximityModule  extends ReactContextBaseJavaModule implements SensorEventListener {

    private SensorManager sensorManager = null;
    private Sensor proximitySensor = null;

    ProximityModule(ReactApplicationContext context){
        super(context);
        sensorManager=(SensorManager)  getReactApplicationContext().getSystemService(Context.SENSOR_SERVICE);
        proximitySensor=sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY);
    }

    @NonNull
    @Override
    public String getName() {
        return "ProximityModule";
    }

   

    @ReactMethod
    public void checkProximitySensor(Promise promise){
       
        if (proximitySensor!=null){
            promise.resolve(true);
        }else{
            promise.reject(new Exception("Device does not have Proximity"));
        }
    }

    @ReactMethod
    public void startListening() {
        sensorManager.registerListener(this, proximitySensor, SensorManager.SENSOR_DELAY_NORMAL);
    }

    @ReactMethod
    public void stopListening() {
        sensorManager.unregisterListener(this);
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (event.sensor.getType() == Sensor.TYPE_PROXIMITY) {
            float proximityValue = event.values[0];

            WritableMap params = Arguments.createMap();
            params.putDouble("proximity", proximityValue);

            getReactApplicationContext()
                    .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                    .emit("proximityChanged", params);
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {

    }

}

