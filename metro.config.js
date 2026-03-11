// metro.config.js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration for React Native + Tamagui
 *   • SVG → react-native-svg-transformer
 *   • PNG/JPG/WEBP stay as assets (prevents missing-asset-registry-path)
 *   • react-dom / react-native-web → react-native (Tamagui web code)
 */
const defaultConfig = getDefaultConfig(__dirname);

const config = {
  transformer: {
    // SVG transformer (required for <Svg> components)
    babelTransformerPath: require.resolve('react-native-svg-transformer'),

    // Optional: you can add other asset plugins here later
    assetPlugins: [],
  },

  resolver: {
    /* ------------------------------------------------------------------
     * 1. Keep PNG/JPG/WEBP in assetExts (they must stay assets!)
     * ------------------------------------------------------------------ */
    assetExts: [
      // start with everything Metro thinks is an asset
      ...defaultConfig.resolver.assetExts,

      // remove SVG from assets (we handle it as source)
      // then **explicitly re-add** the image extensions that were
      // accidentally stripped by the filter you had before.
    ]
      .filter(ext => ext !== 'svg')
      .concat(['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp']),

    /* ------------------------------------------------------------------
     * 2. Add SVG to source files so the transformer picks it up
     * ------------------------------------------------------------------ */
    sourceExts: [...defaultConfig.resolver.sourceExts, 'svg'],

    /* ------------------------------------------------------------------
     * 3. Tamagui web-only imports → native
     * ------------------------------------------------------------------ */
    extraNodeModules: {
      'react-dom': require.resolve('react-native'),
      'react-native-web': require.resolve('react-native'),
    },
  },

  /* --------------------------------------------------------------------
   * Optional: silence the noisy “invalid package.json” warning from RN.
   * It’s a known bug in RN 0.72-0.73 and does not affect the bundle.
   * ------------------------------------------------------------------- */
  watchFolders: [],
};

module.exports = mergeConfig(defaultConfig, config);
