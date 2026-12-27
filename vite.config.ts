import { defineConfig, loadEnv, type Connect } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleInvitation } from './api/invitation.js';

export default defineConfig(({ mode }) => {
  const { INVITATION_EMAIL } = loadEnv(mode, process.cwd(), 'INVITATION_');
  const mount = ({ middlewares }: { middlewares: Connect.Server }) => {
    middlewares.use('/api/invitation', (req, res) => handleInvitation(req, res, INVITATION_EMAIL));
  };

  return {
    plugins: [
      react(),
      tailwindcss(),
      { name: 'invitation-mail', configureServer: mount, configurePreviewServer: mount }
    ],
    server: { port: 3000, host: '0.0.0.0' }
  };
});
