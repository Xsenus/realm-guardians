package ru.xsenus.realmguardians;

import android.content.Intent;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.yandex.mobile.ads.common.*;
import com.yandex.mobile.ads.interstitial.*;
import com.yandex.mobile.ads.rewarded.*;

@CapacitorPlugin(name = "RuStoreGame")
public final class StoreBridge extends Plugin {
    static void install(MainActivity activity) { activity.registerPlugin(StoreBridge.class); }

    @PluginMethod public void channel(PluginCall call) {
        JSObject result = new JSObject();
        result.put("channel", BuildConfig.RG_CHANNEL);
        call.resolve(result);
    }

    @PluginMethod public void browser(PluginCall call) {
        Uri url = Uri.parse(call.getString("url", ""));
        String host = url.getHost();
        boolean payment = !BuildConfig.RG_CHANNEL.equals("demo") &&
            ("yookassa.ru".equals(host) || "yoomoney.ru".equals(host) ||
             ("strazhi-rubezha.ru".equals(host) && "/api/rustore/pay".equals(url.getPath())));
        boolean policy = "https://yandex.ru/legal/confidential/".equals(url.toString()) ||
            "https://strazhi-rubezha.ru/api/rustore/privacy".equals(url.toString()) ||
            "https://strazhi-rubezha.ru/api/rustore/terms".equals(url.toString());
        if ((!payment && !policy) || !"https".equals(url.getScheme()) || !url.getAuthority().equals(host)) {
            call.reject("Unsupported destination");
            return;
        }
        try {
            getActivity().startActivity(new Intent(Intent.ACTION_VIEW, url).addCategory(Intent.CATEGORY_BROWSABLE));
            call.resolve();
        } catch (Exception e) {
            call.reject("Browser unavailable");
        }
    }

    private final Handler ui = new Handler(Looper.getMainLooper());
    private Session current;
    private boolean active() {
        return getActivity() != null && !getActivity().isFinishing() && !getActivity().isDestroyed()
            && getActivity().hasWindowFocus();
    }

    @PluginMethod public void show(PluginCall call) {
        ui.post(() -> {
            if (current != null || !active() || !call.getBoolean("consent", false)) {
                call.reject("Ad unavailable");
                return;
            }
            Session session = new Session(call);
            current = session;
            ui.postDelayed(session.timeout, 9000);
            try {
                YandexAds.setAgeRestricted(true);
                YandexAds.setUserConsent(false);
                YandexAds.setLocationTracking(false);
                YandexAds.setAppAdAnalyticsReporting(false);
                YandexAds.initialize(getContext(), () -> ui.post(session::loadAd));
            } catch (RuntimeException e) { session.finish(false); }
        });
    }

    @Override protected void handleOnDestroy() {
        ui.post(() -> { if (current != null) current.finish(false); });
    }

    private final class Session implements RewardedAdEventListener, InterstitialAdEventListener {
        private final PluginCall call;
        private final Runnable timeout = () -> finish(false);
        private final boolean video;
        private boolean rewarded;
        private RewardedAdLoader videoLoader;
        private InterstitialAdLoader fullLoader;
        private RewardedAd reward;
        private InterstitialAd full;
        Session(PluginCall call) {
            this.call = call;
            video = call.getBoolean("rewarded", false);
        }

        void loadAd() {
            if (current != this || !active()) { finish(false); return; }
            try {
                AdRequest request = new AdRequest.Builder(video ? BuildConfig.RG_REWARD : BuildConfig.RG_INTERSTITIAL).build();
                if (video) {
                    videoLoader = new RewardedAdLoader(getActivity());
                    videoLoader.loadAd(request, new RewardedAdLoadListener() {
                        public void onAdLoaded(RewardedAd ad) {
                            if (current != Session.this || !active()) { finish(false); return; }
                            reward = ad;
                            reward.setAdEventListener(Session.this);
                            try { reward.show(getActivity()); } catch (RuntimeException e) { finish(false); }
                        }
                        public void onAdFailedToLoad(AdRequestError error) { finish(false); }
                    });
                } else {
                    fullLoader = new InterstitialAdLoader(getActivity());
                    fullLoader.loadAd(request, new InterstitialAdLoadListener() {
                        public void onAdLoaded(InterstitialAd ad) {
                            if (current != Session.this || !active()) { finish(false); return; }
                            full = ad;
                            full.setAdEventListener(Session.this);
                            try { full.show(getActivity()); } catch (RuntimeException e) { finish(false); }
                        }
                        public void onAdFailedToLoad(AdRequestError error) { finish(false); }
                    });
                }
            } catch (RuntimeException e) { finish(false); }
        }

        public void onAdShown() { ui.removeCallbacks(timeout); }
        public void onRewarded(Reward ignored) { rewarded = true; }
        public void onAdDismissed() { finish(true); }
        public void onAdFailedToShow(AdError error) { finish(false); }
        public void onAdClicked() {}
        public void onAdImpression(ImpressionData data) {}

        void finish(boolean shown) {
            if (current != this) return;
            current = null;
            ui.removeCallbacks(timeout);
            if (reward != null) reward.setAdEventListener(null);
            if (full != null) full.setAdEventListener(null);
            if (videoLoader != null) videoLoader.cancelLoading();
            if (fullLoader != null) fullLoader.cancelLoading();
            JSObject result = new JSObject();
            result.put("shown", shown);
            result.put("rewarded", shown && video && rewarded);
            call.resolve(result);
        }
    }
}
