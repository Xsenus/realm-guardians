package ru.xsenus.realmguardians;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override public void onCreate(android.os.Bundle savedInstanceState) {
        StoreBridge.install(this);
        super.onCreate(savedInstanceState);
    }
}
