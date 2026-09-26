package com.refit;

import android.content.Context;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import androidx.annotation.NonNull;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class EarpieceModuleDynamic extends ReactContextBaseJavaModule {
    @NonNull
    @Override
    public String getName() {
        return "EarpieceModuleDynamic";
    }

    private final ReactApplicationContext context;
    MediaPlayer mediaPlayer;

    public EarpieceModuleDynamic(ReactApplicationContext context){
        super(context);
        this.context = context;
    }


    @ReactMethod
    public void playWithMedia(String path){

        boolean isPlaying = false;
        if (!isPlaying) {
            try {
                AudioManager audioManager = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
                mediaPlayer = new MediaPlayer();
                mediaPlayer.setDataSource(getReactApplicationContext(), Uri.parse(path));
                audioManager.setMode(AudioManager.MODE_IN_CALL);
                audioManager.setSpeakerphoneOn(false);
                mediaPlayer.prepareAsync();
                mediaPlayer.start();
            }catch (Exception e){
                e.printStackTrace();
            }
        }
    }

    @ReactMethod
    public void stopMedia() {
        if (mediaPlayer != null && mediaPlayer.isPlaying()) {
            mediaPlayer.stop();
            mediaPlayer.reset();
            mediaPlayer.release();
            mediaPlayer = null;
        }
    }
}
