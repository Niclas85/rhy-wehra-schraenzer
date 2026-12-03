import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        mitglieder: resolve(__dirname, 'mitglieder.html'),
        tour: resolve(__dirname, 'tour.html'),
        schraenzerball: resolve(__dirname, 'schraenzerball.html'),
        galerie: resolve(__dirname, 'galerie.html'),
        chronik: resolve(__dirname, 'chronik.html'),
        verein: resolve(__dirname, 'verein.html'),
        presse: resolve(__dirname, 'presse.html'),
        mitgliedWerden: resolve(__dirname, 'mitglied-werden.html'),
        kontakt: resolve(__dirname, 'kontakt.html'),
        impressum: resolve(__dirname, 'impressum.html'),
        datenschutz: resolve(__dirname, 'datenschutz.html'),
        admin: resolve(__dirname, 'admin.html'),
      },
    },
  },
});
