# 📡 MBG Monitoring API Documentation

This documentation details the API endpoints available in the MBG Monitoring backend system. The API is built using [ElysiaJS](https://elysiajs.com/), focusing on performance and type safety.

## Base URL

By default, the API runs on:
```
http://localhost:3000
```

## Endpoints

### 1. Get Dashboard Data

Retrieves the complete dataset for the MBG program, including all school levels (jenjang), beneficiary counts, and health risk statistics.

- **URL**: `/api/dashboard`
- **Method**: `GET`
- **Auth**: None

#### Success Response

- **Code**: `200 OK`
- **Content-Type**: `application/json`

```json
{
  "success": true,
  "data": [
    {
      "kode_wilayah": "000000",
      "nama_wilayah": "National",
      "id_level_wilayah": 0,
      "jenjang": "SD",
      "jumlah_satuan_pendidikan": 140000,
      "jumlah_penerima_manfaat": 2500000,
      "jumlah_laki": 1300000,
      "jumlah_perempuan": 1200000,
      "jumlah_kondisi_khusus": 5000,
      "jumlah_alergi": 1200,
      "jumlah_fobia": 300,
      "jumlah_intoleransi": 500,
      "jumlah_satpen_negeri": 100000,
      "jumlah_satpen_swasta": 40000,
      "tahun": 2026,
      "last_update": "2026-01-18 10:00:00"
    },
    // ... more items
  ],
  "lastUpdate": "2026-01-18 10:00:00",
  "fetchedAt": "2026-01-18T10:05:00.000Z"
}
```

#### Error Response

- **Code**: `200 OK` (Application level error) or `500 Internal Server Error`

```json
{
  "success": false,
  "error": "Failed to fetch data from upstream API",
  "data": [],
  "lastUpdate": "",
  "fetchedAt": "2026-01-18T10:05:00.000Z"
}
```

## Data Types

### `MBGDataItem`

| Field | Type | Description |
|-------|------|-------------|
| `kode_wilayah` | string | Region code |
| `nama_wilayah` | string | Region name |
| `id_level_wilayah` | number | Region level ID |
| `jenjang` | string | Education level (SD, SMP, SMA, etc.) |
| `jumlah_satuan_pendidikan` | number | Total number of schools |
| `jumlah_penerima_manfaat` | number | Total beneficiaries (students) |
| `jumlah_laki` | number | Total male students |
| `jumlah_perempuan` | number | Total female students |
| `jumlah_kondisi_khusus` | number | Students with special needs |
| `jumlah_alergi` | number | Students with allergies |
| `jumlah_fobia` | number | Students with phobias |
| `jumlah_intoleransi` | number | Students with food intolerance |
| `jumlah_satpen_negeri` | number | Total public schools |
| `jumlah_satpen_swasta` | number | Total private schools |
| `tahun` | number | Data year |
| `last_update` | string | Timestamp of last data update from source |

## Integration

### Frontend Integration (React)

The frontend communicates with this API via proxy configuration in Vite.

```typescript
// vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true,
  }
}
```

### Type Safety (Elysia Eden)

For best type safety, use Elysia Eden client:

```typescript
import { edenFetch } from '@elysiajs/eden';
import type { App } from '../../index'; // Import backend App type

const fetch = edenFetch<App>('http://localhost:3000');

const { data, error } = await fetch('/api/dashboard', { method: 'GET' });
```
