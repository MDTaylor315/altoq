package com.altoq

import android.app.Activity
import android.graphics.Color
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class BackgroundColorModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "BackgroundColorModule"

    @ReactMethod
    fun setBackgroundColor(colorHex: String) {
        val activity = reactApplicationContext.currentActivity
        if (activity != null) {
            try {
                val color = Color.parseColor(colorHex)
                activity.window.decorView.setBackgroundColor(color)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    @ReactMethod
    fun resetBackgroundColor() {
        val activity = reactApplicationContext.currentActivity
        if (activity != null) {
            try {
                val primaryColor = activity.resources.getColor(R.color.primary, null)
                activity.window.decorView.setBackgroundColor(primaryColor)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }
}
