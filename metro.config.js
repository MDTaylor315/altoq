const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;

const config = {
  transformer: {
    // Esto es lo que convierte el SVG en un componente funcional en lugar de un número
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  resolver: {
    // Sacamos el svg de assets para que no lo trate como imagen estática
    assetExts: assetExts.filter((ext) => ext !== 'svg'),
    // Lo agregamos a sourceExts para que lo trate como código fuente
    sourceExts: [...sourceExts, 'svg'],
  },
};
module.exports = mergeConfig(getDefaultConfig(__dirname), config);
