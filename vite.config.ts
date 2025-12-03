import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import {
  ElementPlusResolver,
  NaiveUiResolver
} from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite';
import AutoImport from 'unplugin-auto-import/vite'
import Pages from 'vite-plugin-pages'
import Layouts from 'vite-plugin-vue-layouts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    Pages(),
    Layouts(),
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        'pinia',
      ],
    }),
    Components({
      resolvers: [
        ElementPlusResolver(),
        NaiveUiResolver(),
      ],
    }),
  ],
})
 