package com.refit;

import android.content.Context;
import android.nfc.NfcAdapter;
import android.nfc.NfcManager;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class NFCModule extends ReactContextBaseJavaModule {


    ReactContext context;

    NFCModule(ReactContext context){
        this.context = context;
    }


    @NonNull
    @Override
    public String getName() {
        return "NFCModule";
    }

    @ReactMethod
    public void getNFCStatus(Promise promise){
        NfcManager manager =(NfcManager) context.getSystemService(Context.NFC_SERVICE);
        NfcAdapter adapter = manager.getDefaultAdapter();

        if (adapter!=null){
            if (adapter.isEnabled()){
                promise.resolve("Nfc is working");
            }else{
                promise.resolve("Nfc is not enabled");
            }
        }else{
            promise.reject(new Exception("Device does not support Nfc"));
        }
    }
}
