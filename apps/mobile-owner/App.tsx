/**
 * App.tsx — مشوار للمعارض (Owner)
 *
 * WebView shell that loads the owner dashboard at BASE + '/owner'.
 * BASE is set via the EXPO_PUBLIC_APP_URL env var (falls back to localhost).
 *
 * Features:
 *   - Full-screen WebView with loading spinner overlay
 *   - Android hardware back-button navigates WebView history
 */

import React, { useRef, useState, useCallback } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView, type WebViewNavigation } from 'react-native-webview';

// Base URL — set EXPO_PUBLIC_APP_URL to the deployed domain.
const BASE: string =
  process.env.EXPO_PUBLIC_APP_URL?.replace(/\/$/, '') ?? 'http://localhost:3000';

// Owner dashboard surface path
const ENTRY_URL = `${BASE}/owner`;

// Brand color for the owner app (dark navy)
const PRIMARY = '#131722';

export default function App() {
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);

  // Track whether WebView can go back (used for Android back-button).
  const canGoBackRef = useRef(false);

  const handleNavigationStateChange = useCallback(
    (state: WebViewNavigation) => {
      canGoBackRef.current = state.canGoBack;
    },
    []
  );

  // Android hardware back-button: navigate WebView history first.
  React.useEffect(() => {
    if (Platform.OS !== 'android') return;

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (canGoBackRef.current) {
          webViewRef.current?.goBack();
          return true; // event consumed
        }
        return false; // let the OS handle (exit)
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* StatusBar: dark content — dark icons on the light owner header */}
      <StatusBar style="dark" backgroundColor={PRIMARY} />

      <WebView
        ref={webViewRef}
        source={{ uri: ENTRY_URL }}
        style={styles.webView}
        onNavigationStateChange={handleNavigationStateChange}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        // Allow inline media and JS (needed by Next.js app)
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        // Forward cookies so auth sessions survive navigation
        sharedCookiesEnabled
      />

      {/* Loading overlay — fades away once the page is ready */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={PRIMARY} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#131722',
  },
  webView: {
    flex: 1,
  },
  loadingOverlay: {
    // Covers the whole screen while the first page loads
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#131722',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
