// SeriesHub Ad Banner Component
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';

// AdMob Test Unit IDs (Replace with your real IDs for production)
export const AD_UNIT_IDS = {
  // Test IDs - REPLACE WITH YOUR REAL IDs BEFORE PUBLISHING
  BANNER: Platform.select({
    ios: 'ca-app-pub-3940256099942544/2934735716',
    android: 'ca-app-pub-3940256099942544/6300978111',
    default: 'ca-app-pub-3940256099942544/6300978111',
  }),
  INTERSTITIAL: Platform.select({
    ios: 'ca-app-pub-3940256099942544/4411468910',
    android: 'ca-app-pub-3940256099942544/1033173712',
    default: 'ca-app-pub-3940256099942544/1033173712',
  }),
  REWARDED: Platform.select({
    ios: 'ca-app-pub-3940256099942544/1712485313',
    android: 'ca-app-pub-3940256099942544/5224354917',
    default: 'ca-app-pub-3940256099942544/5224354917',
  }),
};

// Production IDs Template - Replace XXXXXXXXXX with your actual IDs
// Publisher ID: pub-7833741634331980
/*
export const PRODUCTION_AD_UNIT_IDS = {
  BANNER: Platform.select({
    ios: 'ca-app-pub-7833741634331980/XXXXXXXXXX',
    android: 'ca-app-pub-7833741634331980/XXXXXXXXXX',
    default: 'ca-app-pub-7833741634331980/XXXXXXXXXX',
  }),
  INTERSTITIAL: Platform.select({
    ios: 'ca-app-pub-7833741634331980/XXXXXXXXXX',
    android: 'ca-app-pub-7833741634331980/XXXXXXXXXX',
    default: 'ca-app-pub-7833741634331980/XXXXXXXXXX',
  }),
};
*/

interface AdBannerProps {
  size?: 'banner' | 'largeBanner' | 'mediumRectangle';
}

// Placeholder component for web/development
export const AdBanner: React.FC<AdBannerProps> = ({ size = 'banner' }) => {
  const [isNative, setIsNative] = useState(false);

  useEffect(() => {
    // Check if we're on native platform
    setIsNative(Platform.OS === 'ios' || Platform.OS === 'android');
  }, []);

  // For web preview, show placeholder
  if (!isNative || Platform.OS === 'web') {
    const height = size === 'mediumRectangle' ? 250 : size === 'largeBanner' ? 100 : 50;
    return (
      <View style={[styles.adPlaceholder, { height }]}>
        <Text style={styles.adPlaceholderText}>📢 Ad Space</Text>
        <Text style={styles.adSubtext}>Ads appear on mobile devices</Text>
      </View>
    );
  }

  // On native, this would render the actual ad
  // The actual BannerAd component from react-native-google-mobile-ads
  // requires a development build, so we show placeholder in Expo Go
  return (
    <View style={[styles.adPlaceholder, { height: 50 }]}>
      <Text style={styles.adPlaceholderText}>📢 AdMob Banner</Text>
    </View>
  );
};

// Native Ad Banner (for production builds)
export const NativeAdBanner: React.FC<AdBannerProps> = ({ size = 'banner' }) => {
  // This component will be used in production builds
  // For Expo Go, we use the placeholder above
  
  // In a production build, you would import:
  // import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
  
  // And render:
  // <BannerAd
  //   unitId={AD_UNIT_IDS.BANNER}
  //   size={BannerAdSize.BANNER}
  //   requestOptions={{
  //     requestNonPersonalizedAdsOnly: true,
  //   }}
  // />
  
  return <AdBanner size={size} />;
};

const styles = StyleSheet.create({
  adPlaceholder: {
    backgroundColor: '#2a2a4a',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3a3a5a',
    borderStyle: 'dashed',
  },
  adPlaceholderText: {
    color: '#8b5cf6',
    fontSize: 14,
    fontWeight: '600',
  },
  adSubtext: {
    color: '#666',
    fontSize: 11,
    marginTop: 4,
  },
});

// Interstitial Ad Helper
export const showInterstitialAd = async (): Promise<boolean> => {
  // This function would be called after certain actions
  // like viewing 3 show details, or when leaving the app
  
  // In production build:
  // import { InterstitialAd, AdEventType } from 'react-native-google-mobile-ads';
  // const interstitial = InterstitialAd.createForAdRequest(AD_UNIT_IDS.INTERSTITIAL);
  // await interstitial.load();
  // await interstitial.show();
  
  console.log('Interstitial ad would show here in production');
  return true;
};

// Track ad interactions for analytics
export const AD_FREQUENCY = {
  showDetailViews: 0,
  interstitialThreshold: 5, // Show interstitial every 5 show details viewed
};

export const trackShowDetailView = () => {
  AD_FREQUENCY.showDetailViews++;
  if (AD_FREQUENCY.showDetailViews >= AD_FREQUENCY.interstitialThreshold) {
    AD_FREQUENCY.showDetailViews = 0;
    showInterstitialAd();
  }
};
