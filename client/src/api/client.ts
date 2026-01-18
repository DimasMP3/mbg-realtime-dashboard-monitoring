import type { DashboardResponse } from '../types';

const API_BASE_URL = '/api';

export async function fetchDashboardData(): Promise<DashboardResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/dashboard`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: DashboardResponse = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        return {
            success: false,
            data: [],
            lastUpdate: '',
            fetchedAt: new Date().toISOString(),
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}
