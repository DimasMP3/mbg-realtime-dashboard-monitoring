# MBG Monitoring Dashboard

![Status](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![Version](https://img.shields.io/badge/Version-1.0.0-orange)

A high-performance, real-time monitoring dashboard for the **Makan Bergizi Gratis (MBG)** program by Kemendikdasmen. This application provides comprehensive visualization of beneficiary data, school distribution, and health risk analysis across different education levels in Indonesia.

## 🌟 Overview

The **MBG Monitoring Dashboard** is designed to provide stakeholders with immediate access to critical data regarding the MBG program. By leveraging a modern tech stack, the application ensures fast data retrieval, seamless interactivity, and a professional, responsive user interface.

### Key Capabilities
- **Real-time Data Fetching**: Directly integrates with the official Kemendikdasmen API.
- **Interactive Visualization**: Explorable charts for beneficiaries, health risks, and demographics.
- **Yearly Comparison**: Seamless switching between data years (2025/2026).
- **Responsive Design**: Optimized for large screens and mobile devices.

## 🚀 Technology Stack

Built with a focus on performance, type safety, and modern development practices.

| Component | Technology | Description |
|-----------|------------|-------------|
| **Runtime** | [Bun](https://bun.sh/) | Ultra-fast JavaScript runtime & package manager. |
| **Backend** | [ElysiaJS](https://elysiajs.com/) | High-performance framework for building standards-compliant APIs. |
| **Frontend** | [Vite](https://vitejs.dev/) + [React](https://react.dev/) | Fast build tool and UI library for a smooth user experience. |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first CSS framework for rapid, distinct UI design. |
| **Charts** | [Recharts](https://recharts.org/) | Composable visualization library built on React components. |
| **Icons** | [Lucide React](https://lucide.dev/) | Beautiful, consistent, and customizable icons. |
| **Type Safety** | [TypeScript](https://www.typescriptlang.org/) | End-to-end type safety from backend to frontend. |

## 📊 Features

### 1. KPI Summary Cards
Instant visibility into the most important metrics:
- **Total Beneficiaries**: Aggregate count of students receiving benefits.
- **Total Schools**: Number of participating educational institutions.
- **Health Risks**: Early warning system for allergy, phobia, and intolerance cases.
- **Special Necessities**: Tracking for students with special needs.

### 2. Advanced Data Visualization
- **Beneficiaries by Level (Jenjang)**: Horizontal bar chart visualizing distribution across SD, SMP, SMA, etc.
- **School Type Distribution**: Donut chart comparing Public (Negeri) vs Private (Swasta) schools.
- **Health Risk Analysis**: Interactive charts breaking down health conditions.
- **Gender Demographics**: Stacked bar analysis of male vs. female students per level.

### 3. Detailed Data Table
A full-featured tabular view of the raw data, allowing users to:
- Sort by any column (Jenjang, Beneficiaries, Schools, etc.).
- View granular details for precise auditing.

### 4. Real-time Clock & Status
- **WIB Clock**: Always-on display of Western Indonesia Time for context.
- **Data Freshness**: Indicators showing exactly when the data was last updated from the source.

## 🛠️ Installation & Setup

Follow these steps to get the project running on your local machine.

### Prerequisites
- [Bun](https://bun.sh/) installed (v1.0 or higher)
- [Git](https://git-scm.com/)

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/mbg-monitoring.git
cd mbg-monitoring
```

### Step 2: Install Backend Dependencies
This installs the dependencies for the ElysiaJS server.
```bash
bun install
```

### Step 3: Install Frontend Dependencies
Navigate to the client directory and install React dependencies.
```bash
cd client
bun install
cd ..
```

### Step 4: Run the Application
You can run both the backend and frontend simultaneously.

**Terminal 1 (Backend):**
```bash
bun run dev
# Server running at http://localhost:3000
```

**Terminal 2 (Frontend):**
```bash
bun run dev:client
# Client running at http://localhost:5173
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser to view the dashboard.

## 📁 Project Structure

A Monorepo-style structure separating concerns between API and Client.

```
mbg-monitoring/
├── src/                          # Backend Source Code (ElysiaJS)
│   ├── index.ts                  # Server Entry Point & CORS Setup
│   ├── routes/                   # API Routes Definition
│   │   └── dashboard.ts          # Main Dashboard Endpoint
│   ├── services/                 # Business Logic & External API Calls
│   │   └── mbg.service.ts        # MBG Data Fetcher with caching/retry
│   └── types/                    # Shared Type Definitions
│       └── index.ts              # Data Interfaces
│
├── client/                       # Frontend Source Code (React)
│   ├── src/
│   │   ├── api/                  # API Integration Layer
│   │   ├── components/           # UI Components
│   │   │   ├── charts/           # Visualization Components (Recharts)
│   │   │   ├── Header.tsx        # App Header & Controls
│   │   │   ├── KPICards.tsx      # Summary Cards
│   │   │   └── DataTable.tsx     # Data Grid
│   │   ├── hooks/                # Custom React Hooks (useDashboardData)
│   │   ├── lib/                  # Utilities (cn, formatters)
│   │   ├── types/                # Frontend Type Definitions
│   │   ├── App.tsx               # Main Component Layout
│   │   ├── main.tsx              # React Entry Point
│   │   └── index.css             # Tailwind Global Styles
│   ├── vite.config.ts            # Vite Configuration & Proxy
│   └── index.html                # HTML Entry Point
│
├── APIdocs.md                    # Detailed API Documentation
├── package.json                  # Root Dependencies & Scripts
└── README.md                     # Project Documentation
```

## 📡 API Documentation

For detailed information about the backend endpoints, data formats, and integration patterns, please refer to the **[API Documentation](APIdocs.md)**.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.