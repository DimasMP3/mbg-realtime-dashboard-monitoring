import { Elysia } from 'elysia';
import { fetchMBGData } from '../services/mbg.service';

export const dashboardRoutes = new Elysia({ prefix: '/api' })
    .get('/dashboard', async () => {
        const result = await fetchMBGData();

        if (!result.success) {
            return {
                success: false,
                error: result.error,
                data: [],
                lastUpdate: '',
                fetchedAt: new Date().toISOString(),
            };
        }

        return {
            success: true,
            data: result.data,
            lastUpdate: result.lastUpdate,
            fetchedAt: new Date().toISOString(),
        };
    });
