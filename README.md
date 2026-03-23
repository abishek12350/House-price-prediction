# 🏠 HousePredict v2 — AI House Price Prediction (India)

Full-stack web app to predict house construction costs across all Indian states and districts.

---

## 📁 Project Structure

```
house-price-prediction-v2/
├── frontend/
│   ├── index.html   ← Landing, Sign Up, Login, Dashboard
│   ├── style.css    ← Dark theme UI
│   ├── data.js      ← All 36 states, districts, multipliers, worker wages
│   └── app.js       ← Auth, cost engine, AI prediction, 3D canvas
├── backend/
│   ├── server.js    ← Express REST API
│   └── package.json
└── README.md
```

---

## 🚀 Quick Start

### Option A — Frontend only (no server)
Open `frontend/index.html` directly in a browser.

### Option B — With backend
```bash
cd backend
npm install
node server.js
# → http://localhost:3000
```

---

## ✨ New in v2

| Feature | Details |
|---------|---------|
| Email field | Sign Up now requires name, phone, email, password |
| All 36 States & UTs | Every Indian state and Union Territory with cost multipliers |
| District selection | 700+ districts, dynamically loaded per state |
| Construction duration | Slider: 30–730 days |
| Worker count | Slider: 2–50 workers |
| Worker salary | State-wise daily wage (unskilled + skilled) included in cost |
| Full material split | Stone, Sand, Cement, Bricks, Steel, Glass — qty + cost each |
| Labour split | Unskilled workers + Skilled workers separately |
| Grand total breakdown | Materials + Labour + Finishing + Electrical + Bathrooms + Parking |
| AI detailed split | AI returns full cost split per category |

---

## 🌐 API Reference

### POST /api/predict
```json
{
  "sqft": 1200,
  "floors": 2,
  "bedrooms": 3,
  "bathrooms": 2,
  "carParking": true,
  "quality": "standard",
  "state": "Tamil Nadu",
  "district": "Chennai",
  "days": 180,
  "workers": 10
}
```

### Response
```json
{
  "success": true,
  "prediction": {
    "builtUp": 2400,
    "materialBreakdown": {
      "stone":   { "qty": "3600 cu.ft", "unitPrice": 97,  "total": 349200 },
      "sand":    { "qty": "4800 cu.ft", "unitPrice": 43,  "total": 206400 },
      "cement":  { "qty": "960 bags",   "unitPrice": 385, "total": 369600 },
      "bricks":  { "qty": "19200 pcs",  "unitPrice": "7300/1000", "total": 140160 },
      "steel":   { "qty": "9600 kg",    "unitPrice": 69,  "total": 662400 },
      "glass":   { "qty": "348 sqft",   "unitPrice": 87,  "total": 30276 },
      "subtotal": 1758036
    },
    "labourBreakdown": {
      "unskilledWorkers": { "count": 10, "days": 180, "dailyRate": 650, "total": 1170000 },
      "skilledWorkers":   { "count": 4,  "days": 180, "dailyRate": 1040,"total": 748800  },
      "subtotal": 1918800
    },
    "constructionBreakdown": {
      "finishing": 1959120,
      "electricalPlumbing": 587736,
      "bathrooms": 160000,
      "carParking": 210000
    },
    "summary": {
      "totalCost": 6593692,
      "lowRange": 5934323,
      "highRange": 7384934,
      "costPerSqft": 2747,
      "constructionDays": 180,
      "dailyCost": 36632
    }
  }
}
```

---

## 🏗 Cost Formula

```
Built-up area  = Land sqft × Floors

Materials:
  Stone cost   = (builtUp × 1.5 cu.ft)  × stone price
  Sand cost    = (builtUp × 2.0 cu.ft)  × sand price
  Cement cost  = (builtUp × 0.4 × qualMult bags) × cement price
  Brick cost   = (builtUp × 8 bricks)   × brick price / 1000
  Steel cost   = (builtUp × 4 × qualMult kg) × steel price
  Glass cost   = (builtUp × 0.12 + beds×20 sqft) × glass price

Labour:
  Unskilled    = workers × dailyWage × days
  Skilled      = (workers × 0.4) × (dailyWage × 1.6) × days

Construction:
  Finishing    = builtUp × ₹600 × stateMult × qualMult
  Electrical   = builtUp × ₹180 × stateMult × qualMult
  Bathrooms    = count × ₹80,000 × qualMult
  Parking      = ₹1,50,000 × stateMult (if selected)

Grand Total    = Materials + Labour + Construction
```

---

## 📍 State Cost Multipliers

| State | Multiplier |
|-------|-----------|
| Lakshadweep | 1.80 |
| Ladakh | 1.75 |
| Andaman & Nicobar | 1.70 |
| Delhi | 1.65 |
| Maharashtra | 1.60 |
| Goa | 1.55 |
| Kerala | 1.50 |
| Karnataka / Himachal | 1.40 |
| Tamil Nadu / Telangana / Haryana | 1.35 |
| Gujarat / Punjab | 1.30 |
| Manipur / Uttarakhand | 1.30 |
| Assam / West Bengal | 1.15–1.20 |
| Rajasthan | 1.15 |
| Uttar Pradesh | 1.10 |
| MP / CG / Odisha / Jharkhand | 1.05 |
| Bihar | 1.00 |

---

## 📝 License
MIT — Free to use and modify.
