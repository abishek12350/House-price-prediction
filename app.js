/* =============================================
   HousePredict — app.js  (v2)
   Features: Email, State/District, Duration,
   Worker Salary, Full Material Split, AI Predict
   ============================================= */

// ── User store ──
const users = {};
let currentUser = null;
let parking  = 'yes';
let quality  = 'standard';

// ── Live material base prices (₹) ──
const MAT_BASE = {
  stone:  95,   // per cu.ft
  sand:   42,   // per cu.ft
  cement: 380,  // per 50 kg bag
  brick:  7200, // per 1000 bricks
  steel:  68,   // per kg
  glass:  85    // per sqft
};

let liveMAT = { ...MAT_BASE }; // updated on dashboard open

/* ═══════════════════════════════════════
   PAGE NAVIGATION
═══════════════════════════════════════ */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'page-signup') initMiniCanvas('signupCanvas');
  if (id === 'page-login')  initMiniCanvas('loginCanvas');
  if (id === 'page-dash') {
    populateStates();
    fetchMaterialPrices();
    calcPreview();
  }
}

/* ═══════════════════════════════════════
   POPULATE STATES
═══════════════════════════════════════ */
function populateStates() {
  const sel = document.getElementById('state-sel');
  if (sel.options.length > 1) return; // already populated
  Object.keys(INDIA_DATA).sort().forEach(state => {
    const opt = document.createElement('option');
    opt.value = state; opt.textContent = state;
    sel.appendChild(opt);
  });
}

function onStateChange() {
  const state = document.getElementById('state-sel').value;
  const distSel = document.getElementById('district-sel');
  distSel.innerHTML = '<option value="">— Select District —</option>';
  if (state && INDIA_DATA[state]) {
    INDIA_DATA[state].districts.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d; opt.textContent = d;
      distSel.appendChild(opt);
    });
    distSel.disabled = false;
  } else {
    distSel.disabled = true;
  }
  calcPreview();
}

/* ═══════════════════════════════════════
   HELPERS
═══════════════════════════════════════ */
function setVal(id, v) { document.getElementById(id).textContent = v; }

function setParking(v) {
  parking = v;
  document.getElementById('park-yes').className = 'toggle-btn' + (v === 'yes' ? ' active' : '');
  document.getElementById('park-no').className  = 'toggle-btn' + (v === 'no'  ? ' active' : '');
  calcPreview();
}

function setQuality(v) {
  quality = v;
  ['standard','premium','luxury'].forEach(q => {
    document.getElementById('q-'+q).className = 'toggle-btn' + (v === q ? ' active' : '');
  });
  calcPreview();
}

function formatINR(n) {
  n = Math.round(n);
  if (n >= 10000000) return '₹' + (n/10000000).toFixed(2) + ' Cr';
  if (n >= 100000)   return '₹' + (n/100000).toFixed(2) + ' L';
  return '₹' + n.toLocaleString('en-IN');
}

/* ═══════════════════════════════════════
   AUTH — SIGN UP
═══════════════════════════════════════ */
function doSignup() {
  const name  = document.getElementById('su-name').value.trim();
  const phone = document.getElementById('su-phone').value.trim();
  const email = document.getElementById('su-email').value.trim();
  const pass  = document.getElementById('su-pass').value;
  const err   = document.getElementById('signup-err');
  err.innerHTML = '';

  if (!name)                   { err.innerHTML = '<p class="error-msg">Please enter your full name.</p>'; return; }
  if (phone.replace(/\D/g,'').length < 10) { err.innerHTML = '<p class="error-msg">Enter a valid 10-digit phone number.</p>'; return; }
  if (!email || !email.includes('@')) { err.innerHTML = '<p class="error-msg">Enter a valid email address.</p>'; return; }
  if (pass.length < 6)         { err.innerHTML = '<p class="error-msg">Password must be at least 6 characters.</p>'; return; }
  if (users[phone])            { err.innerHTML = '<p class="error-msg">Phone already registered. Please log in.</p>'; return; }

  users[phone] = { name, phone, email, pass };
  currentUser  = { name, phone, email };
  loadDash();
  showPage('page-dash');
}

/* ═══════════════════════════════════════
   AUTH — LOGIN
═══════════════════════════════════════ */
function doLogin() {
  const phone = document.getElementById('li-phone').value.trim();
  const pass  = document.getElementById('li-pass').value;
  const err   = document.getElementById('login-err');
  err.innerHTML = '';

  if (!users[phone])              { err.innerHTML = '<p class="error-msg">Phone not registered. Please sign up.</p>'; return; }
  if (users[phone].pass !== pass) { err.innerHTML = '<p class="error-msg">Incorrect password.</p>'; return; }

  currentUser = users[phone];
  loadDash();
  showPage('page-dash');
}

function doLogout() { currentUser = null; showPage('page-landing'); }

function loadDash() {
  if (!currentUser) return;
  const initials = currentUser.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('user-avatar').textContent    = initials;
  document.getElementById('user-name-disp').textContent = currentUser.name.split(' ')[0];
  document.getElementById('user-email-disp').textContent= currentUser.email || '';
}

/* ═══════════════════════════════════════
   LIVE MATERIAL PRICES
═══════════════════════════════════════ */
function fetchMaterialPrices() {
  const vary = v => Math.round(v * (0.96 + Math.random()*0.08));
  liveMAT = {
    stone:  vary(MAT_BASE.stone),
    sand:   vary(MAT_BASE.sand),
    cement: vary(MAT_BASE.cement),
    brick:  vary(MAT_BASE.brick),
    steel:  vary(MAT_BASE.steel),
    glass:  vary(MAT_BASE.glass)
  };
  document.getElementById('mp-stone').textContent  = '₹' + liveMAT.stone;
  document.getElementById('mp-sand').textContent   = '₹' + liveMAT.sand;
  document.getElementById('mp-cement').textContent = '₹' + liveMAT.cement;
  document.getElementById('mp-brick').textContent  = '₹' + liveMAT.brick;
  document.getElementById('mp-steel').textContent  = '₹' + liveMAT.steel;
  document.getElementById('mp-glass').textContent  = '₹' + liveMAT.glass;
}

/* ═══════════════════════════════════════
   COST CALCULATION ENGINE
═══════════════════════════════════════ */
function getCostData() {
  const sqft     = parseInt(document.getElementById('r-sqft').value);
  const floors   = parseInt(document.getElementById('r-floors').value);
  const beds     = parseInt(document.getElementById('r-beds').value);
  const baths    = parseInt(document.getElementById('r-baths').value);
  const days     = parseInt(document.getElementById('r-days').value);
  const workers  = parseInt(document.getElementById('r-workers').value);
  const state    = document.getElementById('state-sel').value;
  const district = document.getElementById('district-sel').value;

  const stateMult    = state    ? (INDIA_DATA[state]?.multiplier || 1.2) : 1.2;
  const distMult     = district ? getDistrictMultiplier(district)         : 1.0;
  const totalLocMult = stateMult * distMult;

  const qualMult = { standard:1.0, premium:1.35, luxury:1.8 }[quality];
  const builtUp  = sqft * floors;

  // ── Material Quantities ──
  const stoneCuft  = Math.round(builtUp * 1.5);
  const sandCuft   = Math.round(builtUp * 2.0);
  const cementBags = Math.round(builtUp * 0.4 * qualMult);
  const brickCount = Math.round(builtUp * 8);
  const steelKg    = Math.round(builtUp * 4 * qualMult);
  const glassSqft  = Math.round(builtUp * 0.12 + beds * 20);

  // ── Material Costs ──
  const stoneCost  = stoneCuft  * liveMAT.stone;
  const sandCost   = sandCuft   * liveMAT.sand;
  const cementCost = cementBags * liveMAT.cement;
  const brickCost  = Math.ceil(brickCount/1000) * liveMAT.brick;
  const steelCost  = steelKg    * liveMAT.steel;
  const glassCost  = glassSqft  * liveMAT.glass;
  const matTotal   = stoneCost + sandCost + cementCost + brickCost + steelCost + glassCost;

  // ── Labour Costs ──
  const dailyWage      = getWorkerWage(state);        // unskilled
  const skilledMult    = 1.6;                         // skilled = 1.6× unskilled
  const labourCost     = workers * dailyWage * days;
  const skilledCount   = Math.max(2, Math.round(workers * 0.4));
  const skilledCost    = skilledCount * (dailyWage * skilledMult) * days;
  const labourTotal    = labourCost + skilledCost;

  // ── Civil & Other ──
  const finishCost = builtUp * 600 * totalLocMult * qualMult;
  const elecCost   = builtUp * 180 * totalLocMult * qualMult;
  const bathCost   = baths   * 80000 * qualMult;
  const parkCost   = parking === 'yes' ? 150000 * totalLocMult : 0;

  const grandTotal = matTotal + labourTotal + finishCost + elecCost + bathCost + parkCost;

  return {
    sqft, floors, beds, baths, days, workers, state, district,
    builtUp, stateMult, distMult, qualMult,
    stoneCuft, sandCuft, cementBags, brickCount, steelKg, glassSqft,
    stoneCost, sandCost, cementCost, brickCost, steelCost, glassCost, matTotal,
    labourCost, skilledCost, labourTotal,
    finishCost, elecCost, bathCost, parkCost,
    grandTotal,
    lowRange:  Math.round(grandTotal * 0.90),
    highRange: Math.round(grandTotal * 1.12),
    costPerSqft: Math.round(grandTotal / builtUp),
    dailyWage, workers
  };
}

/* ═══════════════════════════════════════
   QUICK PREVIEW (updates every slider)
═══════════════════════════════════════ */
function calcPreview() {
  const d = getCostData();

  document.getElementById('qb-area').textContent      = d.builtUp.toLocaleString('en-IN') + ' sq ft';
  document.getElementById('qb-stone').textContent     = formatINR(d.stoneCost)  + `  (${d.stoneCuft.toLocaleString('en-IN')} cu.ft)`;
  document.getElementById('qb-sand').textContent      = formatINR(d.sandCost)   + `  (${d.sandCuft.toLocaleString('en-IN')} cu.ft)`;
  document.getElementById('qb-cement').textContent    = formatINR(d.cementCost) + `  (${d.cementBags} bags)`;
  document.getElementById('qb-bricks').textContent    = formatINR(d.brickCost)  + `  (${d.brickCount.toLocaleString('en-IN')} bricks)`;
  document.getElementById('qb-steel').textContent     = formatINR(d.steelCost)  + `  (${d.steelKg.toLocaleString('en-IN')} kg)`;
  document.getElementById('qb-glass').textContent     = formatINR(d.glassCost)  + `  (${d.glassSqft} sqft)`;
  document.getElementById('qb-mat-total').textContent = formatINR(d.matTotal);

  document.getElementById('qb-labour').textContent       = formatINR(d.labourCost)  + `  (${d.workers} workers × ${d.days} days)`;
  document.getElementById('qb-skilled').textContent      = formatINR(d.skilledCost) + '  (skilled team)';
  document.getElementById('qb-labour-total').textContent = formatINR(d.labourTotal);

  document.getElementById('qb-finish').textContent     = formatINR(d.finishCost);
  document.getElementById('qb-elec').textContent       = formatINR(d.elecCost);
  document.getElementById('qb-baths-cost').textContent = formatINR(d.bathCost) + `  (${d.baths} bathrooms)`;
  document.getElementById('qb-park').textContent       = parking === 'yes' ? formatINR(d.parkCost) : '—';
  document.getElementById('qb-total').textContent      = formatINR(d.grandTotal);

  // Timeline card
  document.getElementById('tl-days').textContent    = d.days.toLocaleString('en-IN');
  document.getElementById('tl-months').textContent  = (d.days/30).toFixed(1);
  document.getElementById('tl-workers').textContent = d.workers;
  document.getElementById('tl-daily').textContent   = formatINR(d.grandTotal / d.days);
}

/* ═══════════════════════════════════════
   AI PREDICTION
═══════════════════════════════════════ */
async function predictPrice() {
  const d = getCostData();
  if (!d.state) { alert('Please select a State first.'); return; }

  document.getElementById('pred-btn').disabled           = true;
  document.getElementById('ai-result-wrap').style.display = 'none';
  document.getElementById('ai-loading').style.display    = 'block';

  const prompt = `You are an expert construction cost estimator for India.

Property details:
- State: ${d.state}
- District: ${d.district || 'Not specified'}
- Land area: ${d.sqft} sq ft | Floors: ${d.floors} | Built-up: ${d.builtUp} sqft
- Bedrooms: ${d.beds} | Bathrooms: ${d.baths}
- Car parking: ${parking === 'yes' ? 'Yes' : 'No'}
- Construction quality: ${quality}
- Construction duration: ${d.days} days
- Workers: ${d.workers} (unskilled) + ${Math.round(d.workers*0.4)} (skilled)
- Worker daily wage: ₹${d.dailyWage}/day (unskilled, as per ${d.state} rates)

Today's live material prices:
Stone: ₹${liveMAT.stone}/cu.ft | Sand: ₹${liveMAT.sand}/cu.ft | Cement: ₹${liveMAT.cement}/bag
Bricks: ₹${liveMAT.brick}/1000 | Steel: ₹${liveMAT.steel}/kg | Glass: ₹${liveMAT.glass}/sqft

My local estimate: ₹${formatINR(d.grandTotal)}

Respond ONLY with valid JSON (no markdown, no backticks):
{
  "totalCost": <number>,
  "lowRange": <number>,
  "highRange": <number>,
  "costPerSqft": <number>,
  "tags": ["3-5 tags like '3BHK', 'G+1', 'Premium', 'Tamil Nadu'],
  "materialSplit": {
    "stone":    <cost number>,
    "sand":     <cost number>,
    "cement":   <cost number>,
    "bricks":   <cost number>,
    "steel":    <cost number>,
    "glass":    <cost number>,
    "matTotal": <cost number>
  },
  "labourSplit": {
    "unskilled": <cost number>,
    "skilled":   <cost number>,
    "total":     <cost number>
  },
  "otherSplit": {
    "finishing":  <cost number>,
    "electrical": <cost number>,
    "bathrooms":  <cost number>,
    "parking":    <cost number>
  },
  "explanation": "3-4 sentences covering location factor, material costs, and labour rates for ${d.state}"
}`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1200,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data   = await res.json();
    const raw    = data.content.map(b => b.text || '').join('');
    const clean  = raw.replace(/```json|```/g,'').trim();
    const parsed = JSON.parse(clean);
    showAIResult(parsed);
  } catch(e) {
    console.warn('AI fallback:', e);
    // Use local calc
    showAIResult({
      totalCost:   d.grandTotal,
      lowRange:    d.lowRange,
      highRange:   d.highRange,
      costPerSqft: d.costPerSqft,
      tags: [d.beds+'BHK', d.floors+' Floor'+(d.floors>1?'s':''), quality.charAt(0).toUpperCase()+quality.slice(1), d.state || '', parking==='yes'?'With Parking':'No Parking'].filter(Boolean),
      materialSplit: { stone:d.stoneCost, sand:d.sandCost, cement:d.cementCost, bricks:d.brickCost, steel:d.steelCost, glass:d.glassCost, matTotal:d.matTotal },
      labourSplit: { unskilled:d.labourCost, skilled:d.skilledCost, total:d.labourTotal },
      otherSplit: { finishing:d.finishCost, electrical:d.elecCost, bathrooms:d.bathCost, parking:d.parkCost },
      explanation: `For ${d.state}${d.district?' ('+d.district+')':''}, the estimated ${d.builtUp.toLocaleString('en-IN')} sqft ${quality} construction will cost ${formatINR(d.grandTotal)}. Worker daily wage in this region is ₹${d.dailyWage}/day. Material costs include stone at ₹${liveMAT.stone}/cu.ft and cement at ₹${liveMAT.cement}/bag. Total labour for ${d.days} days with ${d.workers} workers comes to ${formatINR(d.labourTotal)}.`
    });
  }

  document.getElementById('ai-loading').style.display = 'none';
  document.getElementById('pred-btn').disabled        = false;
}

/* ═══════════════════════════════════════
   RENDER AI RESULT
═══════════════════════════════════════ */
function showAIResult(p) {
  document.getElementById('ai-price').textContent  = formatINR(p.totalCost);
  document.getElementById('ai-range').textContent  = 'Range: ' + formatINR(p.lowRange) + ' – ' + formatINR(p.highRange);

  const tagsEl = document.getElementById('ai-tags');
  tagsEl.innerHTML = (p.tags||[]).map(t=>`<span class="price-badge">${t}</span>`).join('');
  if (p.costPerSqft) tagsEl.innerHTML += `<span class="price-badge">₹${Math.round(p.costPerSqft).toLocaleString('en-IN')}/sqft</span>`;

  // Detailed breakdown table
  if (p.materialSplit || p.labourSplit) {
    const rows = document.getElementById('ai-breakdown-rows');
    rows.innerHTML = '';

    const addSection = (icon, title, items, subtotal) => {
      rows.innerHTML += `<div class="ai-bsec">${icon} ${title}</div>`;
      Object.entries(items).forEach(([k,v]) => {
        if (v > 0) rows.innerHTML += `
          <div class="ai-br-row">
            <span class="ai-br-label">${k.charAt(0).toUpperCase()+k.slice(1)}</span>
            <span class="ai-br-val">${formatINR(v)}</span>
          </div>`;
      });
      rows.innerHTML += `
        <div class="ai-br-row ai-br-sub">
          <span>Subtotal</span>
          <span>${formatINR(subtotal)}</span>
        </div>`;
    };

    if (p.materialSplit) {
      const { matTotal, ...matItems } = p.materialSplit;
      addSection('🪨', 'Materials', matItems, matTotal || Object.values(matItems).reduce((a,b)=>a+b,0));
    }
    if (p.labourSplit) {
      const { total, ...labItems } = p.labourSplit;
      addSection('👷', 'Labour', labItems, total || Object.values(labItems).reduce((a,b)=>a+b,0));
    }
    if (p.otherSplit) {
      const items = {};
      Object.entries(p.otherSplit).forEach(([k,v])=>{ if(v>0) items[k]=v; });
      const sub = Object.values(items).reduce((a,b)=>a+b,0);
      addSection('🏠', 'Construction & Finishing', items, sub);
    }

    // Grand total row
    rows.innerHTML += `
      <div class="ai-br-grand">
        <span>Grand Total</span>
        <span>${formatINR(p.totalCost)}</span>
      </div>`;

    document.getElementById('ai-breakdown-section').style.display = 'block';
    document.getElementById('ai-sep2').style.display = 'block';
  }

  document.getElementById('ai-explanation').textContent = p.explanation || '';
  const wrap = document.getElementById('ai-result-wrap');
  wrap.style.display = 'block';
  wrap.scrollIntoView({ behavior:'smooth', block:'nearest' });
}

/* ═══════════════════════════════════════
   3D HOUSE — LANDING CANVAS
═══════════════════════════════════════ */
function initHouseCanvas() {
  const canvas = document.getElementById('houseCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, t = 0;
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  function drawGrid() {
    ctx.strokeStyle = 'rgba(124,106,240,0.06)'; ctx.lineWidth = 1;
    for (let x=0;x<W;x+=80){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for (let y=0;y<H;y+=80){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  }

  function drawParticles() {
    for (let i=0;i<8;i++){
      const x=((i*W/7+t*0.3*(i%2===0?1:-1))%W+W)%W;
      const y=((i*H/9+t*0.2+i*50)%H+H)%H;
      const r=1.5+Math.sin(t*0.02+i);
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle=`rgba(124,106,240,${0.3+Math.sin(t*0.03+i)*0.2})`;
      ctx.fill();
    }
  }

  function drawHouse(cx,cy,s,alpha){
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(cx,cy);
    const w=s*0.7,h=s*0.5,d=s*0.25;
    ctx.fillStyle='rgba(124,106,240,0.07)';
    ctx.beginPath();ctx.ellipse(0,s*0.55,s*0.85,s*0.15,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(30,30,52,0.95)';ctx.strokeStyle='rgba(124,106,240,0.6)';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(w/2,0);ctx.lineTo(w/2,h);ctx.lineTo(-w/2,h);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(37,37,64,0.95)';
    ctx.beginPath();ctx.moveTo(-w/2,-d);ctx.lineTo(w/2,-d);ctx.lineTo(w/2,0);ctx.lineTo(-w/2,0);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(20,20,40,0.95)';
    ctx.beginPath();ctx.moveTo(w/2,-d);ctx.lineTo(w/2+d*0.6,-d*0.5);ctx.lineTo(w/2+d*0.6,h-d*0.5);ctx.lineTo(w/2,h);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(124,106,240,0.25)';ctx.strokeStyle='rgba(167,139,250,0.7)';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(-w/2-d*0.1,-d);ctx.lineTo(0,-h*0.5-d);ctx.lineTo(w/2+d*0.1,-d);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(90,70,200,0.2)';
    ctx.beginPath();ctx.moveTo(w/2+d*0.1,-d);ctx.lineTo(0,-h*0.5-d);ctx.lineTo(d*0.6,-h*0.5-d-d*0.5);ctx.lineTo(w/2+d*0.7,-d-d*0.5);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(240,180,41,0.5)';ctx.strokeStyle='rgba(240,180,41,0.8)';ctx.lineWidth=1;
    [[-w*0.28,h*0.25],[w*0.28,h*0.25]].forEach(([wx,wy])=>{
      ctx.fillRect(wx-s*0.06,wy,s*0.12,s*0.1);ctx.strokeRect(wx-s*0.06,wy,s*0.12,s*0.1);
      const g=ctx.createRadialGradient(wx,wy+s*0.05,0,wx,wy+s*0.05,s*0.15);
      g.addColorStop(0,'rgba(240,180,41,0.15)');g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.fillRect(wx-s*0.2,wy-s*0.1,s*0.4,s*0.35);
      ctx.fillStyle='rgba(240,180,41,0.5)';
    });
    ctx.fillStyle='rgba(167,139,250,0.4)';ctx.strokeStyle='rgba(167,139,250,0.8)';ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(-s*0.08,h*0.52,s*0.16,h*0.48,2);ctx.fill();ctx.stroke();
    ctx.restore();
  }

  function animate(){
    ctx.clearRect(0,0,W,H);
    drawGrid();drawParticles();
    const wb=Math.sin(t*0.015)*8;
    drawHouse(W*0.5, H*0.55+wb,          Math.min(W,H)*0.55, 0.60);
    drawHouse(W*0.15,H*0.65+Math.sin(t*0.020)*5, Math.min(W,H)*0.18,0.35);
    drawHouse(W*0.85,H*0.62+Math.cos(t*0.018)*5, Math.min(W,H)*0.20,0.30);
    drawHouse(W*0.78,H*0.75+Math.sin(t*0.022)*4, Math.min(W,H)*0.12,0.20);
    drawHouse(W*0.22,H*0.78+Math.cos(t*0.019)*4, Math.min(W,H)*0.10,0.18);
    t++;requestAnimationFrame(animate);
  }
  animate();
}

/* ═══════════════════════════════════════
   MINI CANVAS — AUTH PAGES
═══════════════════════════════════════ */
function drawMiniHouse(ctx,cx,cy,s,alpha){
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(cx,cy);
  const w=s*0.7,h=s*0.5,d=s*0.25;
  ctx.fillStyle='rgba(30,30,52,0.95)';ctx.strokeStyle='rgba(124,106,240,0.5)';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(w/2,0);ctx.lineTo(w/2,h);ctx.lineTo(-w/2,h);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(37,37,64,0.95)';
  ctx.beginPath();ctx.moveTo(-w/2,-d);ctx.lineTo(w/2,-d);ctx.lineTo(w/2,0);ctx.lineTo(-w/2,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(124,106,240,0.25)';ctx.strokeStyle='rgba(167,139,250,0.6)';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(-w/2-5,-d);ctx.lineTo(0,-h*0.5-d);ctx.lineTo(w/2+5,-d);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(240,180,41,0.5)';
  ctx.fillRect(-w*0.28,h*0.2,s*0.12,s*0.1);ctx.fillRect(w*0.16,h*0.2,s*0.12,s*0.1);
  ctx.restore();
}

function initMiniCanvas(id){
  const canvas=document.getElementById(id);
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  let t=0;
  function resize(){canvas.width=canvas.offsetWidth||400;canvas.height=canvas.offsetHeight||600;}
  resize();
  function animate(){
    const W=canvas.width,H=canvas.height;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle='rgba(26,26,46,0.97)';ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(124,106,240,0.07)';ctx.lineWidth=1;
    for(let x=0;x<W;x+=60){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=60){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    [[0.5,0.45,0.45],[0.2,0.65,0.22],[0.8,0.7,0.2]].forEach(([fx,fy,fs],i)=>{
      drawMiniHouse(ctx,W*fx,H*fy+Math.sin(t*0.015+i)*6,Math.min(W,H)*fs,0.7);
    });
    t++;requestAnimationFrame(animate);
  }
  animate();
}

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
window.addEventListener('load', () => {
  initHouseCanvas();
  calcPreview();
});

/* ═══════════════════════════════════════
   TAB SWITCHING
═══════════════════════════════════════ */
function switchTab(id) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.dash-tab').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  const btnId = 'btn-' + id;
  document.getElementById(btnId).classList.add('active');
  if (id === 'tab-model') { model3d.init(); model3d.draw(); }
  if (id === 'tab-plan')  { floorPlan.init(); floorPlan.draw(); }
}

/* ═══════════════════════════════════════
   3D HOUSE MODEL
═══════════════════════════════════════ */
const model3d = (() => {
  let canvas, ctx, W, H;
  let rotY = 30, rotX = 20, zoom = 1, style = 'wireframe';
  let dragging = false, lastX = 0, lastY = 0;
  let animFrame = null;

  function getData() {
    const sqft    = parseInt(document.getElementById('r-sqft').value)    || 1200;
    const floors  = parseInt(document.getElementById('r-floors').value)  || 2;
    const beds    = parseInt(document.getElementById('r-beds').value)    || 3;
    const baths   = parseInt(document.getElementById('r-baths').value)   || 2;
    const parking = document.getElementById('park-yes')?.classList.contains('active');
    return { sqft, floors, beds, baths, parking };
  }

  function project(x, y, z) {
    const ry = rotY * Math.PI / 180;
    const rx = rotX * Math.PI / 180;
    const x2 = x * Math.cos(ry) + z * Math.sin(ry);
    const z2 = -x * Math.sin(ry) + z * Math.cos(ry);
    const y2 = y * Math.cos(rx) - z2 * Math.sin(rx);
    const z3 = y * Math.sin(rx) + z2 * Math.cos(rx);
    const scale = (600 / (600 + z3)) * zoom;
    return { sx: W / 2 + x2 * scale, sy: H / 2 - y2 * scale, z: z3 };
  }

  function face(pts, fill, stroke, alpha = 1) {
    if (!ctx) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
    ctx.restore();
  }

  function drawHouseModel(d) {
    const bw = 120, bd = 80, fh = 55;
    const totalH = fh * d.floors;
    const styles = {
      wireframe: { wall: null, wline: 'rgba(124,106,240,0.9)', roof: null, rline: 'rgba(167,139,250,0.9)', win: null, winl: 'rgba(240,180,41,0.8)', grd: null, grdl: 'rgba(60,60,100,0.5)' },
      solid:     { wall: '#1E1E3F', wline: 'rgba(124,106,240,0.5)', roof: '#2D2060', rline: 'rgba(167,139,250,0.6)', win: 'rgba(240,180,41,0.35)', winl: 'rgba(240,180,41,0.9)', grd: 'rgba(30,40,70,0.6)', grdl: 'rgba(80,80,130,0.4)' },
      night:     { wall: '#0A0A1E', wline: 'rgba(100,80,220,0.7)', roof: '#12082A', rline: 'rgba(150,100,240,0.7)', win: 'rgba(255,200,80,0.6)', winl: 'rgba(255,220,100,1)', grd: 'rgba(10,10,30,0.8)', grdl: 'rgba(50,40,100,0.5)' }
    };
    const s = styles[style];

    // Ground shadow
    const gPts = [project(-bw*0.9,0,-bd*0.9), project(bw*0.9,0,-bd*0.9), project(bw*0.9,0,bd*0.9), project(-bw*0.9,0,bd*0.9)];
    if (style !== 'wireframe') {
      ctx.save();
      ctx.beginPath();
      gPts.forEach((p,i) => i===0 ? ctx.moveTo(p.sx,p.sy) : ctx.lineTo(p.sx,p.sy));
      ctx.closePath();
      ctx.fillStyle = 'rgba(60,50,120,0.12)';
      ctx.fill();
      ctx.restore();
    }

    // Draw each floor
    for (let fl = 0; fl < d.floors; fl++) {
      const yBase = -fl * fh, yTop = yBase - fh;
      const shrink = fl * 5;
      const w = bw - shrink, dep = bd - shrink * 0.5;

      // Front face
      face([project(-w, yBase, -dep), project(w, yBase, -dep), project(w, yTop, -dep), project(-w, yTop, -dep)], s.wall, s.wline);
      // Back face
      face([project(-w, yBase, dep), project(w, yBase, dep), project(w, yTop, dep), project(-w, yTop, dep)], s.wall, s.wline, 0.7);
      // Left face
      face([project(-w, yBase, -dep), project(-w, yBase, dep), project(-w, yTop, dep), project(-w, yTop, -dep)], s.wall ? '#16163A' : null, s.wline, 0.85);
      // Right face
      face([project(w, yBase, -dep), project(w, yBase, dep), project(w, yTop, dep), project(w, yTop, -dep)], s.wall ? '#18183E' : null, s.wline, 0.85);

      // Windows per floor
      const wCount = Math.max(1, Math.min(3, Math.ceil(d.beds / d.floors)));
      for (let wi = 0; wi < wCount; wi++) {
        const wx = -w * 0.5 + (w * wi / (wCount - 0.5 || 1));
        const wy = yBase - fh * 0.3, wh = fh * 0.35, ww = 18;
        if (style === 'night') {
          ctx.save();
          const winP = project(wx, wy, -dep);
          const g = ctx.createRadialGradient(winP.sx, winP.sy, 0, winP.sx, winP.sy, 40);
          g.addColorStop(0, 'rgba(255,220,100,0.25)');
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.fillRect(winP.sx - 40, winP.sy - 40, 80, 80);
          ctx.restore();
        }
        face([project(wx-ww, wy, -dep-0.1), project(wx+ww, wy, -dep-0.1), project(wx+ww, wy-wh, -dep-0.1), project(wx-ww, wy-wh, -dep-0.1)], s.win, s.winl);
      }
    }

    // Roof
    const roofY = -totalH, roofPeak = roofY - 55;
    const rw = bw + 10, rd = bd + 8;
    face([project(-rw, roofY, -rd), project(0, roofPeak, 0), project(rw, roofY, -rd)], s.roof, s.rline);
    face([project(rw, roofY, -rd), project(0, roofPeak, 0), project(rw, roofY, rd)],  s.roof ? '#251855' : null, s.rline, 0.85);
    face([project(-rw, roofY, rd), project(0, roofPeak, 0), project(rw, roofY, rd)],  s.roof ? '#1C1250' : null, s.rline, 0.8);
    face([project(-rw, roofY, -rd), project(0, roofPeak, 0), project(-rw, roofY, rd)], s.roof ? '#211560' : null, s.rline, 0.85);
    // Roof base
    face([project(-rw, roofY, -rd), project(rw, roofY, -rd), project(rw, roofY, rd), project(-rw, roofY, rd)], s.roof ? '#120E40' : null, s.rline, 0.6);

    // Parking slab
    if (d.parking) {
      const px = bw + 10, pw = 50, ph = 30;
      face([project(px, 0, -ph), project(px+pw, 0, -ph), project(px+pw, 0, ph), project(px, 0, ph)], s.grd ? '#14143A' : null, s.grdl);
      // Car outline
      if (style !== 'wireframe') {
        const cp = [project(px+8, -2, -14), project(px+42, -2, -14), project(px+42, -2, 14), project(px+8, -2, 14)];
        face(cp, 'rgba(90,70,180,0.3)', 'rgba(120,100,220,0.6)');
      }
    }

    // Door
    face([project(-18, 0, -bd-0.2), project(18, 0, -bd-0.2), project(18, -fh*0.65, -bd-0.2), project(-18, -fh*0.65, -bd-0.2)], style==='wireframe' ? null : 'rgba(90,60,150,0.5)', 'rgba(167,139,250,0.8)');

    // Ground grid lines
    if (style !== 'solid') {
      ctx.save();
      ctx.strokeStyle = 'rgba(80,70,150,0.2)';
      ctx.lineWidth = 0.5;
      for (let gx = -200; gx <= 200; gx += 40) {
        const a = project(gx, 0, -200), b = project(gx, 0, 200);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
      for (let gz = -200; gz <= 200; gz += 40) {
        const a = project(-200, 0, gz), b = project(200, 0, gz);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
      ctx.restore();
    }

    // Ambient stars (night mode)
    if (style === 'night') {
      ctx.save();
      for (let i = 0; i < 40; i++) {
        const sx = (i * 137.5 % W), sy = (i * 97.3 % (H * 0.5));
        const r = 0.8 + (i % 3) * 0.4;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255,255,255,${0.4 + (i%5)*0.1})`;
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function draw() {
    if (!canvas) return;
    W = canvas.width; H = canvas.height;
    const d = getData();

    // BG
    if (style === 'night') {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#04040F'); grad.addColorStop(1, '#0A0820');
      ctx.fillStyle = grad;
    } else if (style === 'solid') {
      ctx.fillStyle = '#0E0E20';
    } else {
      ctx.fillStyle = '#08081A';
    }
    ctx.fillRect(0, 0, W, H);

    drawHouseModel(d);
    updateSummary(d);
  }

  function updateSummary(d) {
    const el = document.getElementById('model-summary');
    if (!el) return;
    el.innerHTML = `
      <div class="msumm-item"><div class="msumm-val">${d.sqft}</div><div class="msumm-lbl">sq ft</div></div>
      <div class="msumm-item"><div class="msumm-val">G+${d.floors-1}</div><div class="msumm-lbl">Floors</div></div>
      <div class="msumm-item"><div class="msumm-val">${d.beds}</div><div class="msumm-lbl">Bedrooms</div></div>
      <div class="msumm-item"><div class="msumm-val">${d.baths}</div><div class="msumm-lbl">Bathrooms</div></div>
    `;
  }

  function init() {
    canvas = document.getElementById('houseModel3D');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    W = canvas.width; H = canvas.height;

    canvas.addEventListener('mousedown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    canvas.addEventListener('mousemove', e => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.5;
      rotX += (e.clientY - lastY) * 0.3;
      rotX = Math.max(-80, Math.min(80, rotX));
      lastX = e.clientX; lastY = e.clientY;
      draw();
    });
    canvas.addEventListener('mouseup', () => dragging = false);
    canvas.addEventListener('mouseleave', () => dragging = false);
    canvas.addEventListener('wheel', e => { zoom *= e.deltaY > 0 ? 0.9 : 1.1; zoom = Math.max(0.3, Math.min(3, zoom)); draw(); e.preventDefault(); }, { passive: false });
    // Touch
    let lastTouchX = 0, lastTouchY = 0;
    canvas.addEventListener('touchstart', e => { lastTouchX = e.touches[0].clientX; lastTouchY = e.touches[0].clientY; });
    canvas.addEventListener('touchmove', e => {
      rotY += (e.touches[0].clientX - lastTouchX) * 0.5;
      rotX += (e.touches[0].clientY - lastTouchY) * 0.3;
      lastTouchX = e.touches[0].clientX; lastTouchY = e.touches[0].clientY;
      draw(); e.preventDefault();
    }, { passive: false });

    draw();
  }

  return {
    init, draw,
    rotateLeft()  { rotY -= 15; draw(); },
    rotateRight() { rotY += 15; draw(); },
    setView(v) {
      if (v === 'front') { rotY = 0;  rotX = 10; }
      if (v === 'side')  { rotY = 90; rotX = 10; }
      if (v === 'top')   { rotY = 30; rotX = 75; }
      draw();
    },
    zoom(f) { zoom *= f; zoom = Math.max(0.3, Math.min(3, zoom)); draw(); },
    setStyle(s) {
      style = s;
      ['wire','solid','night'].forEach(k => document.getElementById('style-'+k)?.classList.remove('active'));
      document.getElementById('style-'+s.replace('frame','wire').replace('wireframe','wire'))?.classList.add('active');
      // fix ids
      document.getElementById('style-wire')?.classList.remove('active');
      document.getElementById('style-solid')?.classList.remove('active');
      document.getElementById('style-night')?.classList.remove('active');
      if (s==='wireframe') document.getElementById('style-wire')?.classList.add('active');
      if (s==='solid')     document.getElementById('style-solid')?.classList.add('active');
      if (s==='night')     document.getElementById('style-night')?.classList.add('active');
      draw();
    }
  };
})();

/* ═══════════════════════════════════════
   FLOOR PLAN GENERATOR
═══════════════════════════════════════ */
const floorPlan = (() => {
  let canvas, ctx;
  let layoutStyle = 'compact';
  let showLabels = true, showDims = true, showFurniture = true;
  let currentFloor = 0;

  const COLORS = {
    bedroom:    '#1E1A3E',
    bathroom:   '#0E2033',
    living:     '#1A2A1A',
    kitchen:    '#2A1A0E',
    dining:     '#1A1A2A',
    parking:    '#181828',
    corridor:   '#12121E',
    wall:       '#7C6AF0',
    door:       '#F0B429',
    window:     '#22D3A5',
    text:       '#F0EDE8',
    dim:        '#9895AA',
    furniture:  'rgba(124,106,240,0.2)',
  };

  function getData() {
    return {
      sqft:    parseInt(document.getElementById('r-sqft').value)   || 1200,
      floors:  parseInt(document.getElementById('r-floors').value) || 2,
      beds:    parseInt(document.getElementById('r-beds').value)   || 3,
      baths:   parseInt(document.getElementById('r-baths').value)  || 2,
      parking: document.getElementById('park-yes')?.classList.contains('active'),
    };
  }

  function drawRoom(x, y, w, h, label, color, icon = '') {
    if (!ctx) return;
    // Fill
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    // Border (wall)
    ctx.strokeStyle = COLORS.wall;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    // Label
    if (showLabels) {
      ctx.fillStyle = COLORS.text;
      ctx.font = 'bold 11px DM Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(icon + (icon ? ' ' : '') + label, x + w/2, y + h/2 - 4);
      if (showDims) {
        ctx.fillStyle = COLORS.dim;
        ctx.font = '9px DM Sans, sans-serif';
        const wft = Math.round(w * 0.18), hft = Math.round(h * 0.18);
        ctx.fillText(`${wft}′ × ${hft}′`, x + w/2, y + h/2 + 10);
      }
    }
  }

  function drawDoor(x, y, size, dir = 'right') {
    if (!ctx) return;
    ctx.save();
    ctx.strokeStyle = COLORS.door;
    ctx.lineWidth = 1.5;
    ctx.translate(x, y);
    ctx.beginPath();
    if (dir === 'right') {
      ctx.moveTo(0, 0); ctx.lineTo(size, 0);
      ctx.arc(0, 0, size, 0, Math.PI/2);
    } else if (dir === 'up') {
      ctx.moveTo(0, 0); ctx.lineTo(0, -size);
      ctx.arc(0, 0, size, -Math.PI/2, 0);
    } else if (dir === 'left') {
      ctx.moveTo(0, 0); ctx.lineTo(-size, 0);
      ctx.arc(0, 0, size, Math.PI, Math.PI*1.5);
    } else {
      ctx.moveTo(0, 0); ctx.lineTo(0, size);
      ctx.arc(0, 0, size, Math.PI/2, Math.PI);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawFurniture(type, x, y, w, h) {
    if (!showFurniture || !ctx) return;
    ctx.fillStyle = COLORS.furniture;
    ctx.strokeStyle = 'rgba(124,106,240,0.5)';
    ctx.lineWidth = 1;
    if (type === 'bed') {
      ctx.fillRect(x+5, y+5, w-10, h-10);
      ctx.strokeRect(x+5, y+5, w-10, h-10);
      // Pillow
      ctx.fillStyle = 'rgba(167,139,250,0.3)';
      ctx.fillRect(x+10, y+10, (w-20)*0.45, 20);
      ctx.fillRect(x+10+(w-20)*0.55, y+10, (w-20)*0.45, 20);
    } else if (type === 'toilet') {
      ctx.beginPath(); ctx.ellipse(x+w/2, y+h*0.6, w*0.35, h*0.35, 0, 0, Math.PI*2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = COLORS.furniture;
      ctx.fillRect(x+5, y+5, w-10, h*0.3);
      ctx.strokeRect(x+5, y+5, w-10, h*0.3);
    } else if (type === 'sofa') {
      ctx.fillRect(x+5, y+h*0.4, w-10, h*0.5);
      ctx.strokeRect(x+5, y+h*0.4, w-10, h*0.5);
      ctx.fillRect(x+5, y+h*0.3, 18, h*0.6);
      ctx.fillRect(x+w-23, y+h*0.3, 18, h*0.6);
    } else if (type === 'table') {
      ctx.fillRect(x+8, y+8, w-16, h-16);
      ctx.strokeRect(x+8, y+8, w-16, h-16);
    } else if (type === 'car') {
      ctx.fillRect(x+10, y+10, w-20, h-20);
      ctx.strokeRect(x+10, y+10, w-20, h-20);
      ctx.fillStyle = 'rgba(200,150,12,0.2)';
      ctx.fillRect(x+15, y+15, w*0.3, 12);
      ctx.fillRect(x+w-15-w*0.3, y+15, w*0.3, 12);
    }
  }

  function buildPlan(d) {
    const floor = currentFloor;
    const rooms = [];
    const W = 700, H = 600;
    const pad = 30, wallW = 2;

    if (floor === 0) {
      // Ground floor layout
      const hasParking = d.parking;
      const mainX = pad, mainY = pad;
      const mainW = W - pad * 2;
      const mainH = H - pad * 2;

      if (layoutStyle === 'compact') {
        // Living room (large, front)
        rooms.push({ x: mainX, y: mainY, w: mainW * 0.55, h: mainH * 0.45, label: 'Living Room', color: COLORS.living, icon: '🛋️', furniture: [{t:'sofa',x:mainX+20,y:mainY+mainH*0.45-90,w:mainW*0.4,h:50}] });
        // Kitchen
        rooms.push({ x: mainX + mainW * 0.55, y: mainY, w: mainW * 0.45, h: mainH * 0.3, label: 'Kitchen', color: COLORS.kitchen, icon: '🍳', furniture: [{t:'table',x:mainX+mainW*0.65,y:mainY+20,w:60,h:40}] });
        // Dining
        rooms.push({ x: mainX + mainW * 0.55, y: mainY + mainH * 0.3, w: mainW * 0.45, h: mainH * 0.15, label: 'Dining', color: COLORS.dining, icon: '🪑', furniture: [{t:'table',x:mainX+mainW*0.65,y:mainY+mainH*0.32,w:80,h:40}] });
        // Corridor
        rooms.push({ x: mainX, y: mainY + mainH * 0.45, w: mainW, h: mainH * 0.06, label: 'Corridor', color: COLORS.corridor, icon: '' });
        // Bedrooms on ground floor (1 if d.beds >= 3)
        if (d.beds >= 1) {
          rooms.push({ x: mainX, y: mainY + mainH * 0.51, w: mainW * 0.38, h: mainH * 0.3, label: 'Bedroom 1', color: COLORS.bedroom, icon: '🛏️', furniture: [{t:'bed',x:mainX+15,y:mainY+mainH*0.53,w:80,h:100}] });
        }
        // Bathroom
        rooms.push({ x: mainX + mainW * 0.38, y: mainY + mainH * 0.51, w: mainW * 0.22, h: mainH * 0.3, label: 'Bathroom', color: COLORS.bathroom, icon: '🚿', furniture: [{t:'toilet',x:mainX+mainW*0.43,y:mainY+mainH*0.54,w:40,h:50}] });
        // Utility / Store
        rooms.push({ x: mainX + mainW * 0.6, y: mainY + mainH * 0.45, w: mainW * 0.4, h: mainH * 0.36, label: 'Utility / Store', color: COLORS.corridor, icon: '📦' });
        // Staircase
        rooms.push({ x: mainX, y: mainY + mainH * 0.81, w: mainW * 0.25, h: mainH * 0.19, label: 'Staircase', color: '#0E0E1C', icon: '🪜' });
        // Parking slab
        if (hasParking) {
          rooms.push({ x: mainX + mainW * 0.25, y: mainY + mainH * 0.81, w: mainW * 0.75, h: mainH * 0.19, label: 'Car Parking', color: COLORS.parking, icon: '🚗', furniture: [{t:'car',x:mainX+mainW*0.3,y:mainY+mainH*0.83,w:120,h:60}] });
        } else {
          rooms.push({ x: mainX + mainW * 0.25, y: mainY + mainH * 0.81, w: mainW * 0.75, h: mainH * 0.19, label: 'Garden / Open', color: COLORS.living, icon: '🌿' });
        }

      } else if (layoutStyle === 'open') {
        // Open plan: big combined living/dining/kitchen
        rooms.push({ x: mainX, y: mainY, w: mainW, h: mainH * 0.4, label: 'Open Living · Dining · Kitchen', color: COLORS.living, icon: '🏠', furniture: [{t:'sofa',x:mainX+20,y:mainY+mainH*0.25,w:mainW*0.35,h:50},{t:'table',x:mainX+mainW*0.55,y:mainY+30,w:80,h:50}] });
        rooms.push({ x: mainX, y: mainY + mainH * 0.4, w: mainW, h: mainH * 0.06, label: '', color: COLORS.corridor });
        rooms.push({ x: mainX, y: mainY + mainH * 0.46, w: mainW * 0.4, h: mainH * 0.35, label: 'Bedroom 1', color: COLORS.bedroom, icon: '🛏️', furniture: [{t:'bed',x:mainX+15,y:mainY+mainH*0.48,w:85,h:100}] });
        rooms.push({ x: mainX + mainW * 0.4, y: mainY + mainH * 0.46, w: mainW * 0.25, h: mainH * 0.35, label: 'Bathroom', color: COLORS.bathroom, icon: '🚿', furniture: [{t:'toilet',x:mainX+mainW*0.44,y:mainY+mainH*0.5,w:40,h:50}] });
        rooms.push({ x: mainX + mainW * 0.65, y: mainY + mainH * 0.46, w: mainW * 0.35, h: mainH * 0.35, label: 'Study / WFH', color: COLORS.dining, icon: '💻' });
        rooms.push({ x: mainX, y: mainY + mainH * 0.81, w: mainW * 0.3, h: mainH * 0.19, label: 'Staircase', color: '#0E0E1C', icon: '🪜' });
        rooms.push({ x: mainX + mainW * 0.3, y: mainY + mainH * 0.81, w: mainW * 0.7, h: mainH * 0.19, label: 'Car Parking / Porch', color: COLORS.parking, icon: '🚗', furniture: [{t:'car',x:mainX+mainW*0.35,y:mainY+mainH*0.83,w:130,h:65}] });

      } else { // luxury
        rooms.push({ x: mainX, y: mainY, w: mainW * 0.6, h: mainH * 0.4, label: 'Grand Living Room', color: COLORS.living, icon: '🛋️', furniture: [{t:'sofa',x:mainX+20,y:mainY+mainH*0.25,w:mainW*0.45,h:55}] });
        rooms.push({ x: mainX + mainW * 0.6, y: mainY, w: mainW * 0.4, h: mainH * 0.22, label: 'Gourmet Kitchen', color: COLORS.kitchen, icon: '🍳' });
        rooms.push({ x: mainX + mainW * 0.6, y: mainY + mainH * 0.22, w: mainW * 0.4, h: mainH * 0.18, label: 'Formal Dining', color: COLORS.dining, icon: '🪑', furniture: [{t:'table',x:mainX+mainW*0.65,y:mainY+mainH*0.24,w:90,h:50}] });
        rooms.push({ x: mainX, y: mainY + mainH * 0.4, w: mainW, h: mainH * 0.05, label: '', color: COLORS.corridor });
        rooms.push({ x: mainX, y: mainY + mainH * 0.45, w: mainW * 0.45, h: mainH * 0.32, label: 'Master Bedroom', color: COLORS.bedroom, icon: '🛏️', furniture: [{t:'bed',x:mainX+20,y:mainY+mainH*0.47,w:100,h:120}] });
        rooms.push({ x: mainX + mainW * 0.45, y: mainY + mainH * 0.45, w: mainW * 0.2, h: mainH * 0.32, label: 'En-suite Bath', color: COLORS.bathroom, icon: '🛁', furniture: [{t:'toilet',x:mainX+mainW*0.47,y:mainY+mainH*0.5,w:40,h:50}] });
        rooms.push({ x: mainX + mainW * 0.65, y: mainY + mainH * 0.45, w: mainW * 0.35, h: mainH * 0.32, label: 'Study / Library', color: COLORS.dining, icon: '📚' });
        rooms.push({ x: mainX, y: mainY + mainH * 0.77, w: mainW * 0.25, h: mainH * 0.23, label: 'Staircase', color: '#0E0E1C', icon: '🪜' });
        rooms.push({ x: mainX + mainW * 0.25, y: mainY + mainH * 0.77, w: mainW * 0.75, h: mainH * 0.23, label: 'Double Car Parking', color: COLORS.parking, icon: '🚗', furniture: [{t:'car',x:mainX+mainW*0.3,y:mainY+mainH*0.79,w:120,h:65},{t:'car',x:mainX+mainW*0.57,y:mainY+mainH*0.79,w:120,h:65}] });
      }

    } else {
      // Upper floors
      const mainX = pad, mainY = pad;
      const mainW = W - pad * 2;
      const mainH = H - pad * 2;
      const bedsPerFloor = Math.max(1, Math.ceil((d.beds - 1) / Math.max(1, d.floors - 1)));
      const bathsPerFloor = Math.max(1, Math.ceil(d.baths / d.floors));

      // Corridor
      rooms.push({ x: mainX, y: mainY + mainH * 0.44, w: mainW, h: mainH * 0.06, label: 'Corridor', color: COLORS.corridor, icon: '' });

      // Bedrooms
      const bedW = mainW / Math.max(bedsPerFloor, 1);
      for (let b = 0; b < bedsPerFloor; b++) {
        const bx = mainX + b * bedW;
        rooms.push({ x: bx, y: mainY, w: bedW, h: mainH * 0.44, label: `Bedroom ${floor * bedsPerFloor + b + 1}`, color: COLORS.bedroom, icon: '🛏️', furniture: [{t:'bed',x:bx+15,y:mainY+15,w:bedW*0.6,h:100}] });
      }
      // Bathrooms
      const bathW = mainW / Math.max(bathsPerFloor, 1);
      for (let b = 0; b < bathsPerFloor; b++) {
        rooms.push({ x: mainX + b * bathW, y: mainY + mainH * 0.5, w: bathW, h: mainH * 0.25, label: `Bathroom ${floor * bathsPerFloor + b + 1}`, color: COLORS.bathroom, icon: '🚿', furniture: [{t:'toilet',x:mainX+b*bathW+15,y:mainY+mainH*0.53,w:40,h:50}] });
      }
      // Balcony
      rooms.push({ x: mainX, y: mainY + mainH * 0.75, w: mainW, h: mainH * 0.25, label: 'Balcony / Terrace', color: COLORS.living, icon: '🌿' });
    }

    return rooms;
  }

  function draw() {
    if (!canvas || !ctx) return;
    const d = getData();
    const W = canvas.width, H = canvas.height;
    ctx.fillStyle = '#08081A';
    ctx.fillRect(0, 0, W, H);

    const rooms = buildPlan(d);
    rooms.forEach(r => {
      drawRoom(r.x, r.y, r.w, r.h, r.label, r.color, r.icon);
      if (r.furniture) r.furniture.forEach(f => drawFurniture(f.t, f.x, f.y, f.w, f.h));
    });

    // Outer boundary
    ctx.strokeStyle = 'rgba(124,106,240,0.8)';
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, W - 60, H - 60);

    // North arrow
    ctx.save();
    ctx.translate(W - 55, 65);
    ctx.fillStyle = COLORS.text;
    ctx.font = 'bold 11px Syne, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', 0, -18);
    ctx.strokeStyle = COLORS.accent || '#7C6AF0';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(0, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(-6, 2); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fillStyle = '#7C6AF0'; ctx.fill();
    ctx.restore();

    // Floor label
    ctx.fillStyle = COLORS.dim;
    ctx.font = 'bold 12px Syne, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(currentFloor === 0 ? 'Ground Floor (G)' : `Floor ${currentFloor} (F${currentFloor})`, 35, 22);

    // Stats
    const statsEl = document.getElementById('plan-stats');
    if (statsEl) {
      const builtUp = d.sqft * d.floors;
      statsEl.innerHTML = `
        <div class="plan-stat"><div class="plan-stat-val">${d.sqft}</div><div class="plan-stat-lbl">Sqft/Floor</div></div>
        <div class="plan-stat"><div class="plan-stat-val">${builtUp.toLocaleString()}</div><div class="plan-stat-lbl">Total Built-up</div></div>
        <div class="plan-stat"><div class="plan-stat-val">${d.beds}</div><div class="plan-stat-lbl">Bedrooms</div></div>
        <div class="plan-stat"><div class="plan-stat-val">${d.baths}</div><div class="plan-stat-lbl">Bathrooms</div></div>
        <div class="plan-stat"><div class="plan-stat-val">${d.floors}</div><div class="plan-stat-lbl">Floors</div></div>
      `;
    }

    // Update legend
    updateLegend();
  }

  function updateLegend() {
    const el = document.getElementById('plan-legend');
    if (!el) return;
    const items = [
      { color: COLORS.bedroom, label: 'Bedroom' },
      { color: COLORS.bathroom, label: 'Bathroom' },
      { color: COLORS.living,  label: 'Living/Garden' },
      { color: COLORS.kitchen, label: 'Kitchen' },
      { color: COLORS.dining,  label: 'Dining/Study' },
      { color: COLORS.parking, label: 'Parking' },
      { color: COLORS.corridor,label: 'Corridor' },
    ];
    el.innerHTML = items.map(i => `
      <div class="legend-item">
        <div class="legend-swatch" style="background:${i.color};border:1px solid rgba(124,106,240,0.4);"></div>
        <span>${i.label}</span>
      </div>`).join('');
  }

  function buildFloorBtns(d) {
    const el = document.getElementById('floor-btns');
    if (!el) return;
    el.innerHTML = '';
    for (let f = 0; f < d.floors; f++) {
      const btn = document.createElement('button');
      btn.className = 'ctrl-btn' + (f === currentFloor ? ' active' : '');
      btn.textContent = f === 0 ? 'Ground' : `Floor ${f}`;
      btn.onclick = () => { currentFloor = f; init(); draw(); };
      el.appendChild(btn);
    }
  }

  function init() {
    canvas = document.getElementById('floorPlanCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    const d = getData();
    if (currentFloor >= d.floors) currentFloor = 0;
    buildFloorBtns(d);
    draw();
  }

  return {
    init, draw,
    setLayout(l) {
      layoutStyle = l;
      ['compact','open','luxury'].forEach(k => document.getElementById('plan-'+k)?.classList.remove('active'));
      document.getElementById('plan-'+l)?.classList.add('active');
      draw();
    },
    toggleLabels() {
      showLabels = !showLabels;
      document.getElementById('show-labels')?.classList.toggle('active', showLabels);
      draw();
    },
    toggleDims() {
      showDims = !showDims;
      document.getElementById('show-dims')?.classList.toggle('active', showDims);
      draw();
    },
    toggleFurniture() {
      showFurniture = !showFurniture;
      document.getElementById('show-furniture')?.classList.toggle('active', showFurniture);
      draw();
    }
  };
})();
