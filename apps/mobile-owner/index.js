// Entry point — registers the WebView shell (App.tsx) as the app's root.
// (Plain Expo entry; we don't use expo-router here — it's a single WebView.)
import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
