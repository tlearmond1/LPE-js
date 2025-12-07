import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import { terser } from 'rollup-plugin-terser';

export default {
  input: 'src/LearmondPaySheet.js',
  output: {
    file: 'dist/LearmondPaySheet.bundle.js',
    format: 'iife',
    name: 'LearmondPaySheetBundle',
    globals: {
      '@stripe/stripe-js': 'Stripe',
    },
    intro: 'var exports = {};' // for compatibility
  },
  plugins: [
    resolve(),
    commonjs(),
    terser()
  ],
  external: [],
};
