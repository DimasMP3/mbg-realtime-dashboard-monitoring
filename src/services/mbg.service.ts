import { ofetch } from 'ofetch';
import type { MBGApiResponse, MBGDataItem } from '../types';

const MBG_API_URL = 'https://mbg.pdm.kemendikdasmen.go.id/rekapsatpen/getrekapnasional';

// Browser-like User-Agent for API requests
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

export interface FetchResult {
    success: boolean;
    data: MBGDataItem[];
    lastUpdate: string;
    error?: string;
}

export async function fetchMBGData(): Promise<FetchResult> {
    try {
        const response = await ofetch<MBGApiResponse>(MBG_API_URL, {
            method: 'GET',
            retry: 3,
            retryDelay: 1000,
            timeout: 30000,
            headers: {
                'User-Agent': USER_AGENT,
                'Accept': 'application/json',
                'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
            },
        });

        if (response.status === 'success' && response.data) {
            return {
                success: true,
                data: response.data,
                lastUpdate: response.last_update,
            };
        }

        return {
            success: false,
            data: [],
            lastUpdate: '',
            error: response.message || 'Unknown error from API',
        };
    } catch (error) {
        console.error('Error fetching MBG data:', error);
        return {
            success: false,
            data: [],
            lastUpdate: '',
            error: error instanceof Error ? error.message : 'Failed to fetch data',
        };
    }
}
