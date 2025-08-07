import Head from 'next/head';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CacheProvider } from '@emotion/react';
import createEmotionCache from '../styles/createEmotionCache';

import "/styles/globals.css";
import { AuthProvider } from '@contexts/auth';
import WebProvider from '@contexts/web-three-provider';
import App from 'App';
import { AppPreferencesProvider } from '@contexts/app-preferences';

const clientSideEmotionCache = createEmotionCache();

export default function MyApp(props) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>Detrix</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>
      <AppPreferencesProvider>
        <WebProvider>
          <AuthProvider>
            <App>
              <Component {...pageProps} />
            </App>
          </AuthProvider>
        </WebProvider>
      </AppPreferencesProvider>
    </CacheProvider>
  );
}
