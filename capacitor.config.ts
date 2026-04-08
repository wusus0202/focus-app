import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.focus.study',
  appName: 'Focus',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    allowNavigation: [
      'dogwood-concept-451302-j8.firebaseapp.com',
      'accounts.google.com',
      '*.google.com'
    ]
  },
  // 使用標準 Android Chrome User Agent，移除 WebView 標籤
  overrideUserAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36'
};

export default config;