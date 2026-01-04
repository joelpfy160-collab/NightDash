import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nightdash.app',
  appName: 'NightDash',
  webDir: 'dist/public',
  server: {
    url: 'https://nightly-dash--joelpfy160.replit.app',
    cleartext: true
  }
};

export default config;
