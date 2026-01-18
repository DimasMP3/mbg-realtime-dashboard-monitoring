// MBG Data Item Interface - matches API response structure
export interface MBGDataItem {
  tahun: number;
  jenjang: string;
  jumlah_satuan_pendidikan: number;
  date_pull: string;
  jumlah_laki: number;
  jumlah_perempuan: number;
  jumlah_alergi: number;
  jumlah_fobia: number;
  jumlah_intoleransi: number;
  jumlah_penerima_manfaat: number;
  jumlah_kondisi_khusus: number;
  jumlah_satpen_negeri: number;
  jumlah_satpen_swasta: number;
}

// API Response wrapper
export interface MBGApiResponse {
  status: string;
  message: string;
  data: MBGDataItem[];
  last_update: string;
}

// Dashboard API Response
export interface DashboardResponse {
  success: boolean;
  data: MBGDataItem[];
  lastUpdate: string;
  fetchedAt: string;
}
