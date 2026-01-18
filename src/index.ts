import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { dashboardRoutes } from './routes/dashboard';

const app = new Elysia()
  .use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3001'],
    methods: ['GET', 'POST', 'OPTIONS'],
    credentials: true,
  }))
  .use(dashboardRoutes)
  .get('/', () => ({
    message: 'MBG Monitoring API',
    version: '1.0.0',
    endpoints: {
      dashboard: '/api/dashboard',
    },
  }))
  .listen(3000);

console.log(`MBG Monitoring API is running at http://${app.server?.hostname}:${app.server?.port}`);

// Export type for Eden
export type App = typeof app;
