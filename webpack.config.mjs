import path from 'path';
import TerserPlugin from 'terser-webpack-plugin';
import * as Repack from '@callstack/repack';
import {MINI_APPS} from './src/config/mini-apps.config';

export default env => {
  const {
    mode = 'development',
    context = Repack.getDirname(import.meta.url),
    entry = './index.js',
    minimize = mode === 'production',
  } = env || {};
  const platform = env?.platform ?? process.env.PLATFORM;

  if (!platform) {
    throw new Error('Missing platform');
  }

  const dirname = Repack.getDirname(import.meta.url);
  const reactNativePath = path.join(dirname, '../node_modules/react-native');

  const remotes = MINI_APPS.reduce((acc, app) => {
    acc[app.name] = `${app.name}@dynamic`;
    return acc;
  }, {});

  return {
    mode,
    devtool: mode === 'production' ? 'source-map' : false,
    context,
    entry,
    resolve: {
      ...Repack.getResolveOptions(platform),
      alias: {
        'react-native': reactNativePath,
        '@babel/runtime': path.join(dirname, '../node_modules/@babel/runtime'),
      },
    },
    output: {
      clean: true,
      path: path.join(dirname, 'build', platform),
      filename: 'index.bundle',
      chunkFilename: '[name].chunk.bundle',
    },
    optimization: {
      minimize,
      minimizer: [
        new TerserPlugin({
          test: /\.(js)?bundle(\?.*)?$/i,
          extractComments: false,
        }),
      ],
    },
    module: {
      rules: [
        {
          test: /\.[jt]sx?$/,
          include: [
            /node_modules(.*[/\\])+react/,
            /node_modules(.*[/\\])+@react-native/,
            /node_modules(.*[/\\])+@callstack\/repack/,
          ],
          use: 'babel-loader',
        },
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          use: 'babel-loader',
        },
        {
          test: Repack.getAssetExtensionsRegExp(Repack.ASSET_EXTENSIONS),
          use: {
            loader: '@callstack/repack/assets-loader',
          },
        },
      ],
    },
    plugins: [
      new Repack.RepackPlugin({
        platform,
      }),
      new Repack.plugins.ModuleFederationPluginV2({
        name: 'AwesomeHostApp',
        dts: false,
        remotes,
        shared: {
          react: {singleton: true, eager: true, requiredVersion: '19.2.3'},
          'react-native': {singleton: true, eager: true, requiredVersion: '0.84.0'},
        },
      }),
    ],
  };
};
