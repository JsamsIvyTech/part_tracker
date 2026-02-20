# ⚙️ Factory Line Part-Tracker PRO

A professional-grade Manufacturing Execution System (MES) dashboard built for high-performance inventory tracking. This project demonstrates advanced frontend architecture patterns, multi-device synchronization, and real-time state management.

## 🚀 Key Features

- **Multi-Device Synchronization**: Integrated REST API backend allows real-time data syncing between desktop and mobile devices.
- **Advanced State Management**: Powered by **Redux Toolkit** using the Slice pattern and **Async Thunks** for complex network operations.
- **Smart Inventory Logic**: Automatically calculates part statuses (`In-Stock`, `Low`, `Out`) based on unique, part-specific safety thresholds.
- **Material Movement Log**: A full audit trail tracking every "Restock" and "Use" action with unique IDs and timestamps.
- **Responsive Industrial UI**: A premium, dark-mode dashboard built with modern CSS (Glassmorphism, Grid, and Flexbox).
- **Type-Safe Architecture**: Written 100% in **TypeScript** with strict interface definitions for data integrity.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **State**: Redux Toolkit (Slices, Thunks, Selectors)
- **API/Backend**: Axios, JSON Server (Mock REST API)
- **Styling**: Modern CSS3 (Variables, Gradients, Backdrop-filters)

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/factory-part-track.git
   cd factory-part-track
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Central Database (Backend):**
   ```bash
   npm run server
   ```

4. **Start the Frontend Dashboard:**
   ```bash
   npm run dev -- --host
   ```

## 📱 Mobile Access
To view the dashboard on your phone while running locally:
1. Ensure your phone and computer are on the same Wi-Fi.
2. Visit the Network URL provided by Vite (e.g., `http://192.168.1.XXX:5173`).

---
*Developed for the InterEx Group Manufacturing Tech Stack Assessment.*
