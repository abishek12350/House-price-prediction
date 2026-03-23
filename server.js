/**
 * HousePredict v2 — Backend API Server
 * Node.js + Express
 *
 * Run:  npm install && node server.js
 * URL:  http://localhost:3000
 */

const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

/* ════════════════════════════════════
   IN-MEMORY USER STORE
   Replace with MongoDB in production
════════════════════════════════════ */
const users = new Map();

/* ════════════════════════════════════
   MATERIAL BASE PRICES (₹)
════════════════════════════════════ */
const MAT_BASE = {
  stone:  95,
  sand:   42,
  cement: 380,
  brick:  7200,
  steel:  68,
  glass:  85
};

function getLivePrices() {
  const v = x => Math.round(x * (0.96 + Math.random() * 0.08));
  return {
    stone:  v(MAT_BASE.stone),
    sand:   v(MAT_BASE.sand),
    cement: v(MAT_BASE.cement),
    brick:  v(MAT_BASE.brick),
    steel:  v(MAT_BASE.steel),
    glass:  v(MAT_BASE.glass),
    updatedAt: new Date().toISOString()
  };
}

/* ════════════════════════════════════
   STATE MULTIPLIERS
════════════════════════════════════ */
const STATE_MULTIPLIERS = {
  "Andhra Pradesh":1.25,"Arunachal Pradesh":1.45,"Assam":1.15,"Bihar":1.0,
  "Chhattisgarh":1.05,"Goa":1.55,"Gujarat":1.3,"Haryana":1.35,
  "Himachal Pradesh":1.4,"Jharkhand":1.05,"Karnataka":1.4,"Kerala":1.5,
  "Madhya Pradesh":1.05,"Maharashtra":1.6,"Manipur":1.3,"Meghalaya":1.35,
  "Mizoram":1.45,"Nagaland":1.4,"Odisha":1.05,"Punjab":1.3,"Rajasthan":1.15,
  "Sikkim":1.5,"Tamil Nadu":1.35,"Telangana":1.35,"Tripura":1.2,
  "Uttar Pradesh":1.1,"Uttarakhand":1.3,"West Bengal":1.2,
  "Andaman and Nicobar Islands":1.7,"Chandigarh":1.5,
  "Dadra and Nagar Haveli and Daman and Diu":1.4,"Delhi":1.65,
  "Jammu and Kashmir":1.4,"Ladakh":1.75,"Lakshadweep":1.8,"Puducherry":1.3
};

/* Worker daily wage by state (₹/day, unskilled) */
const WORKER_WAGES = {
  "Delhi":750,"Maharashtra":700,"Goa":800,"Karnataka":650,"Kerala":900,
  "Tamil Nadu":650,"Telangana":600,"Andhra Pradesh":580,"Gujarat":620,
  "Rajasthan":500,"Uttar Pradesh":480,"Bihar":450,"Madhya Pradesh":490,
  "Chhattisgarh":480,"Odisha":480,"West Bengal":530,"Punjab":620,
  "Haryana":640,"Himachal Pradesh":600,"Uttarakhand":570,"Jharkhand":470,
  "Assam":510,"Meghalaya":520,"Manipur":530,"Mizoram":560,"Nagaland":550,
  "Arunachal Pradesh":540,"Tripura":510,"Sikkim":620,
  "Andaman and Nicobar Islands":850,"Chandigarh":700,
  "Jammu and Kashmir":580,"Ladakh":650,"Puducherry":620,"Lakshadweep":900,
  "Dadra and Nagar Haveli and Daman and Diu":600
};

const QUALITY_MULT = { standard:1.0, premium:1.35, luxury:1.8 };

/* ════════════════════════════════════
   COST ENGINE
════════════════════════════════════ */
function calcCost(body) {
  const {
    sqft, floors, bedrooms, bathrooms,
    carParking, quality, state, district,
    days, workers
  } = body;

  const prices    = getLivePrices();
  const stateMult = STATE_MULTIPLIERS[state] || 1.2;
  const qualMult  = QUALITY_MULT[quality]    || 1.0;
  const dailyWage = WORKER_WAGES[state]      || 550;
  const builtUp   = sqft * floors;

  // Material quantities
  const stoneCuft  = Math.round(builtUp * 1.5);
  const sandCuft   = Math.round(builtUp * 2.0);
  const cementBags = Math.round(builtUp * 0.4 * qualMult);
  const brickCount = Math.round(builtUp * 8);
  const steelKg    = Math.round(builtUp * 4 * qualMult);
  const glassSqft  = Math.round(builtUp * 0.12 + bedrooms * 20);

  // Material costs
  const stoneCost  = stoneCuft  * prices.stone;
  const sandCost   = sandCuft   * prices.sand;
  const cementCost = cementBags * prices.cement;
  const brickCost  = Math.ceil(brickCount/1000) * prices.brick;
  const steelCost  = steelKg    * prices.steel;
  const glassCost  = glassSqft  * prices.glass;
  const matTotal   = stoneCost + sandCost + cementCost + brickCost + steelCost + glassCost;

  // Labour
  const workerCount  = workers || Math.max(6, Math.round(builtUp / 150));
  const consDays     = days    || 180;
  const skilledCount = Math.max(2, Math.round(workerCount * 0.4));
  const unskilledCost= workerCount  * dailyWage          * consDays;
  const skilledCost  = skilledCount * (dailyWage * 1.6)  * consDays;
  const labourTotal  = unskilledCost + skilledCost;

  // Construction
  const finishCost = builtUp    * 600   * stateMult * qualMult;
  const elecCost   = builtUp    * 180   * stateMult * qualMult;
  const bathCost   = bathrooms  * 80000 * qualMult;
  const parkCost   = carParking ? 150000 * stateMult : 0;

  const grandTotal = matTotal + labourTotal + finishCost + elecCost + bathCost + parkCost;

  return {
    inputs: { sqft, floors, bedrooms, bathrooms, carParking, quality, state, district, days:consDays, workers:workerCount },
    builtUp,
    costPerSqft: Math.round(grandTotal / builtUp),
    materialBreakdown: {
      stone:   { qty: stoneCuft  + ' cu.ft', unitPrice: prices.stone,  total: Math.round(stoneCost)  },
      sand:    { qty: sandCuft   + ' cu.ft', unitPrice: prices.sand,   total: Math.round(sandCost)   },
      cement:  { qty: cementBags + ' bags',  unitPrice: prices.cement, total: Math.round(cementCost) },
      bricks:  { qty: brickCount + ' pcs',   unitPrice: prices.brick + '/1000', total: Math.round(brickCost) },
      steel:   { qty: steelKg    + ' kg',    unitPrice: prices.steel,  total: Math.round(steelCost)  },
      glass:   { qty: glassSqft  + ' sqft',  unitPrice: prices.glass,  total: Math.round(glassCost)  },
      subtotal: Math.round(matTotal)
    },
    labourBreakdown: {
      unskilledWorkers: { count:workerCount,  days:consDays, dailyRate:dailyWage,          total: Math.round(unskilledCost) },
      skilledWorkers:   { count:skilledCount, days:consDays, dailyRate:Math.round(dailyWage*1.6), total: Math.round(skilledCost)   },
      subtotal: Math.round(labourTotal)
    },
    constructionBreakdown: {
      finishing:        Math.round(finishCost),
      electricalPlumbing: Math.round(elecCost),
      bathrooms:        Math.round(bathCost),
      carParking:       Math.round(parkCost)
    },
    liveMaterialPrices: prices,
    summary: {
      totalCost:   Math.round(grandTotal),
      lowRange:    Math.round(grandTotal * 0.9),
      highRange:   Math.round(grandTotal * 1.12),
      costPerSqft: Math.round(grandTotal / builtUp),
      constructionDays: consDays,
      dailyCost:   Math.round(grandTotal / consDays)
    }
  };
}

/* ════════════════════════════════════
   API ROUTES
════════════════════════════════════ */

app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

app.get('/api/material-prices', (_req, res) =>
  res.json({ success: true, prices: getLivePrices() })
);

app.get('/api/states', (_req, res) =>
  res.json({ success: true, states: Object.keys(STATE_MULTIPLIERS).sort() })
);

/** POST /api/auth/signup */
app.post('/api/auth/signup', (req, res) => {
  const { name, phone, email, password } = req.body;
  if (!name || !phone || !email || !password)
    return res.status(400).json({ success:false, message:'All fields are required.' });
  if (phone.replace(/\D/g,'').length < 10)
    return res.status(400).json({ success:false, message:'Enter a valid 10-digit phone number.' });
  if (!email.includes('@'))
    return res.status(400).json({ success:false, message:'Enter a valid email address.' });
  if (password.length < 6)
    return res.status(400).json({ success:false, message:'Password must be at least 6 characters.' });
  if (users.has(phone))
    return res.status(409).json({ success:false, message:'Phone already registered.' });
  users.set(phone, { name, phone, email, password });
  res.json({ success:true, message:'Account created.', user:{ name, phone, email } });
});

/** POST /api/auth/login */
app.post('/api/auth/login', (req, res) => {
  const { phone, password } = req.body;
  const u = users.get(phone);
  if (!u)             return res.status(404).json({ success:false, message:'Phone not registered.' });
  if (u.password !== password) return res.status(401).json({ success:false, message:'Incorrect password.' });
  res.json({ success:true, user:{ name:u.name, phone:u.phone, email:u.email } });
});

/**
 * POST /api/predict
 * Body: { sqft, floors, bedrooms, bathrooms, carParking, quality,
 *         state, district, days, workers }
 */
app.post('/api/predict', (req, res) => {
  const { sqft, floors } = req.body;
  if (!sqft || !floors)
    return res.status(400).json({ success:false, message:'sqft and floors are required.' });
  try {
    const result = calcCost(req.body);
    res.json({ success:true, prediction: result });
  } catch(e) {
    res.status(500).json({ success:false, message: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n🏠 HousePredict v2 — http://localhost:${PORT}`);
  console.log('\n  GET  /api/health');
  console.log('  GET  /api/material-prices');
  console.log('  GET  /api/states');
  console.log('  POST /api/auth/signup  { name, phone, email, password }');
  console.log('  POST /api/auth/login   { phone, password }');
  console.log('  POST /api/predict      { sqft, floors, bedrooms, bathrooms,');
  console.log('                           carParking, quality, state, district,');
  console.log('                           days, workers }\n');
});

module.exports = app;
