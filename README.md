# Danapur ATCS (Advanced Train Control System) | ECR

[![Deploy Status](https://img.shields.io/badge/Status-Live-success)](#)
[![Division](https://img.shields.io/badge/Division-Danapur%20(DNR)-blue)](#)
[![Railway](https://img.shields.io/badge/Railway-East%20Central%20Railway-red)](#)

A high-density dispatch console prototype built for the Danapur Division of the East Central Railway (ECR) for **SIH 2026**. 

This system acts as a sophisticated **Decision Support System (DSS)** for section controllers, combining **AI and Operations Research (OR)** to maximize section throughput, manage disruptions dynamically, and detect hidden headway squeeze opportunities.

---

## 🚀 Live Demo
**[View Live Deployment Here](https://danapur-acts.vercel.app/)**

---

## 📸 System Overview

### 1. Division Active Network & Prime Dashboard
Provides a holistic, live operational view across all 7 sections of the Danapur division.
![Division Overview](public/screenshots/division_overview.png)

### 2. Disruption Management & Train Action Menu
Instantly induce simulated delays or trigger critical recovery sequences directly from the live map.
![Train Action Menu](public/screenshots/action_menu.png)

### 3. Interactive Section Console & Track Schematic
High-fidelity visualization of station nodes, loop lines, and live train precedence assignments (e.g., DNR-PNBE corridor).
![Section Console](public/screenshots/section_console.png)

---

## 🌟 Core Features

### 🧠 Intelligent Decision Support
- **Constraint-Based Scheduling Engine:** Utilizes Google OR-Tools (CP-SAT) to generate conflict-free schedules, balancing 1,700+ weekly trains against platform, track, and priority constraints.
- **Dynamic Routing Layer:** NetworkX-powered (Dijkstra/A*) real-time rerouting.
- **Explainable Recommendations:** Every AI advisory is paired with natural language explanations ("Why this decision was made").
- **Human-in-the-Loop Governance:** Controllers retain ultimate authority to **Approve, Modify, or Override** AI suggestions.

### 🚄 Real-Time Train Monitoring & Conflict Detection
- **Live Division Graph:** Monitors train movements, speeds, and current section occupancy.
- **Spatial & Temporal Conflict Detection:** Predicts downstream cascading delays before they occur and suggests pre-emptive holding or crossing maneuvers.

### 🚦 Advanced Disruption Recovery
- **Dead-Loco Rescue:** Automatically detects locomotive failures, identifies the nearest relief engine depot, and routes it to the stalled train with live ETA tracking.
- **Emergency Green Corridor:** Rapid priority routing for VIP and medical-relief trains overriding standard precedence logic.

### 🔋 Coast Advisory (Sustainability)
- Analyzes unavoidable waiting windows downstream.
- Advises loco-pilots on optimal speed reduction (coasting) to prevent unnecessary hard braking, significantly saving diesel/electricity overhead.

### 🔧 What-If Simulation Workbench
- Controllers can test scenarios in a sandboxed environment: *Hold a train, Proceed a train, Reroute a train, or Change platform allocation*.
- Instantly visualizes the impact on the section's overall **Throughput Multiplier** and **Speed Variance**.

---

## 💻 Technical Architecture

Our architecture is a robust, modular microservice stack that enables real-time AI capabilities:

- **Frontend Application:** React (Vite), Tailwind CSS v4, Framer Motion
- **Optimization Backend:** FastAPI (Python), Google OR-Tools (CP-SAT)
- **Routing Engine:** NetworkX
- **Database:** PostgreSQL (Supabase)
- **Real-Time Communication:** WebSockets

---

## 🛠️ Local Development

To run this prototype locally:

```bash
# Clone the repository
git clone https://github.com/mayankanand-dev/Danapur-ACTS.git

# Navigate and install dependencies
cd Danapur-ACTS
npm install

# Start the development server
npm run dev
```

*Built with ❤️ by Team Code-Blooded (VITBSIH26-241) for SIH 2026*
