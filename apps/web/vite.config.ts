import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

function mapleSyncServerPlugin(): Plugin {
  let activeSyncedProfile: any = null;
  let syncHistory: any[] = [];

  return {
    name: 'maplefill-sync-server',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];

        // Handle CORS preflight
        if (req.method === 'OPTIONS' && url?.startsWith('/api/sync')) {
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
          res.statusCode = 204;
          res.end();
          return;
        }

        if (url === '/api/sync/status') {
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Content-Type', 'application/json');
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              status: 'online',
              server: 'MapleFill Web Sync Engine',
              version: '1.0.0',
              connected: true,
              serverTime: Date.now(),
              hasProfile: Boolean(activeSyncedProfile),
              activeProfileName: activeSyncedProfile?.fullName || null,
            })
          );
          return;
        }

        if (url === '/api/sync/profile') {
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Content-Type', 'application/json');

          if (req.method === 'GET') {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                success: true,
                profile: activeSyncedProfile,
                timestamp: Date.now(),
              })
            );
            return;
          }

          if (req.method === 'POST') {
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });
            req.on('end', () => {
              try {
                const parsed = JSON.parse(body || '{}');
                activeSyncedProfile = parsed.profile || parsed;
                syncHistory.unshift({
                  profile: activeSyncedProfile,
                  timestamp: Date.now(),
                  source: parsed.source || 'client',
                });
                if (syncHistory.length > 20) syncHistory.pop();

                res.statusCode = 200;
                res.end(
                  JSON.stringify({
                    success: true,
                    message: 'Profile synchronized successfully',
                    profile: activeSyncedProfile,
                    updatedAt: Date.now(),
                  })
                );
              } catch (err) {
                res.statusCode = 400;
                res.end(JSON.stringify({ success: false, error: 'Invalid JSON payload' }));
              }
            });
            return;
          }
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mapleSyncServerPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
  },
});
