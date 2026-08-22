# 🚀 TripLuxe — AI-Powered Travel & Indian Railways Super App

> **TripLuxe** is a modern, full-stack AI travel super app featuring **Indian Railways train ticket booking**, **live seat availability & PNR status tracking**, **IRCTC on-train food delivery**, **hotel discovery across all 28 States, 8 Union Territories & 75 UP districts**, and a **Smart Waiting List (WL) Rescue Engine**.

---

## ✨ Features & Key Highlights

### 🚆 1. Indian Railways Train Ticket Booking Engine
- **Specific Station Search**: Search trains across major Indian Railway stations & 3/4-letter codes (`NDLS`, `MMCT`, `HWH`, `MAS`, `SBC`, `BSB`, `LKO`, `CDG`, `ASR`, `SVDK`, `ERS`).
- **Live Seat Availability Status**: Instant badges for **Available** (`AVAILABLE-0042`), **RAC** (`RAC-0008`), and **Waiting List** (`GNWL/WL-0024`, `RLWL`, `TQWL`).
- **Multi-Quota Support**: Filter by **General (GN)**, **Tatkal (TQ)**, **Ladies (LD)**, and **Senior Citizen (SS)**.
- **Berth & Meal Preferences**: Custom preferences (*Lower, Middle, Upper, Side Lower, Side Upper, Window Seat*) & meals (*Veg, Non-Veg, No Meal*).
- **Official E-Ticket Generator**: Generates instant 10-digit PNR tickets with assigned Coach (`B4`), Seat (`32`), status (`CNF`), and 1-click printable PDF/E-Ticket slip.

### 🍔 2. On-Train Food Delivery (IRCTC E-Catering)
- **PNR & Seat Linkage**: Order food directly to your seat using a 10-Digit PNR or Train/Coach/Seat number.
- **Station-wise Delivery**: Select upcoming delivery stations along the route (*Kanpur Central, Agra Cantt, Varanasi Junction, Bhopal, Surat*).
- **Curated Menu**: Deluxe Royal Veg Thali, Special Non-Veg Chicken Thali, Jain Satvik Thali, South Indian Dosa Combo, Hyderabadi Dum Biryani, Chole Bhature.
- **OTP Verification**: 4-digit Delivery OTP generated for station delivery verification.

### 🏨 3. Hotel Discovery Engine (All 28 States, 8 UTs & All 75 UP Districts)
- **Full Coverage of India**: Complete state-to-district hierarchy spanning **all 28 States and 8 Union Territories** of India.
- **All 75 Districts of Uttar Pradesh**: Complete coverage of all 75 UP districts (*Agra, Varanasi, Lucknow, Ayodhya, Mathura, Prayagraj, Noida, Gorakhpur, Jhansi, etc.*).
- **AI Recommendation Score**: Ranks hotels (e.g. `99/100`) based on price, guest reviews, and amenities.

### 🎟️ 4. Live 10-Digit PNR Status & Predictor
- Real-time PNR query engine returning current status vs. booking status.
- **AI Confirmation Probability**: Predicts confirmation chances (e.g., *"95% High Chance of Confirmation"*).

### 🛡️ 5. Smart Waiting List (WL) Rescue Engine
- Automatically generates 5 multi-modal alternative travel routes (Volvo sleeper buses, flight/train combos, cab relays) when trains are sold out.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, Vanilla JavaScript (ES6+), Vanilla CSS (Custom Design System, Glassmorphism).
- **Backend**: Node.js, Express.js REST API Server.
- **Database**: Persistent JSON File ORM (`server/data/db.json`).
- **AI & Rule Engine**: Dual-Layer Provider (Ollama AI + Fallback Rule Engine).

---

## 🚀 Quick Start & Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/TripLuxe.git
   cd TripLuxe
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd server
   npm install
   ```

3. **Start the Express Server**:
   ```bash
   node src/index.js
   ```

4. **Access the App**:
   Open your browser and visit **`http://localhost:3000`**

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/trains/stations` | Returns list of Indian Railway Stations & Codes |
| `GET` | `/api/trains/search` | Search trains between source & destination |
| `GET` | `/api/trains/pnr-status?pnr=...` | Live 10-digit PNR status & AI prediction |
| `POST` | `/api/trains/book` | Book train ticket & generate official PNR |
| `GET` | `/api/food/menu` | Returns IRCTC On-Train E-Catering menu |
| `POST` | `/api/food/order` | Place on-train food delivery order to seat |
| `GET` | `/api/hotels/states` | Returns list of all 36 Indian States/UTs & districts |
| `GET` | `/api/hotels?state=...&district=...` | Filter hotels by state & district |

---

## 📄 License
This project is open-source under the MIT License.
