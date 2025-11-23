// rollup.config.js

import babel from '@rollup/plugin-babel';
import { resolve } from 'path';

const babelOptions = {
  presets: [
    ['@babel/preset-env', { targets: 'defaults' }],
    '@babel/preset-react',
  ],
  babelHelpers: 'bundled',
  exclude: 'node_modules/**',
};

export default {
  input: resolve('src', 'index.js'),
  
  output: [
    {
      file: 'dist/index.js',
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: 'dist/index.esm.js',
      format: 'esm',
      sourcemap: true,
    },
  ],
  
  external: ['react'],

  plugins: [
    babel(babelOptions),
  ],
};