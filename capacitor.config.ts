import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nightdash.app',
  appName: 'NightDash',
  webDir: 'dist/public',
  server: {
    url: 'https://nightly-dash--joelpfy160.replit.app',
    cleartext: true,
    allowNavigation: ['nightly-dash--joelpfy160.replit.app', '*.replit.app', '*.replit.dev']
  },
  android: {
    allowMixedContent: true
  }
};

export default config;
