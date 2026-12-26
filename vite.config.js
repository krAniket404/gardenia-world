import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import photosHandler from './api/photos.js';

const photosApi = {
  name: 'local-photos-api',
  configureServer(server) {
    server.middlewares.use('/api/photos', async (req, res) => {
      const response = {
        setHeader: (...args) => res.setHeader(...args),
        status(statusCode) {
          res.statusCode = statusCode;
          return response;
        },
        json(data) {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
          return response;
        },
      };

      await photosHandler(req, response);
    });
  },
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const serpApiKey = env.SERPAPI_API_KEY || env.SERPAPI_KEY || env.VITE_SERP_API_KEY || '';
  const googleMapsDataId = env.GOOGLE_MAPS_DATA_ID || env.VITE_GOOGLE_MAPS_DATA_ID || '';

  process.env.SERPAPI_API_KEY ??= serpApiKey;
  process.env.GOOGLE_MAPS_DATA_ID ??= googleMapsDataId;

  return {
    plugins: [tailwindcss(), photosApi],
    server: {
      proxy: {
        '/api/serpapi': {
          target: 'https://serpapi.com',
          changeOrigin: true,
          rewrite: (path) => {
            const [, query = ''] = path.split('?');
            const params = new URLSearchParams(query);
            params.set('api_key', serpApiKey);
            return `/search.json?${params}`;
          },
        },
      },
    },
  };
});
