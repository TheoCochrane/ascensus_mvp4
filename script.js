// ==========================================
// 1. GLOBAL STATE & THEMES
// ==========================================
let currentSportKey = 'football';

const sportThemes = {
    football: "NEURAL PRIMING & PITCH AEROBIC CAPACITY",
    basketball: "HIGH CNS POWER & ACHILLES INSURANCE",
    rugby: "COLLISION FRAME & IMPACT ARMOR",
    racket: "ASYMMETRIC CORRECTION & LATERAL BRAKING"
};

// ==========================================
// 2. ONBOARDING & SYNC LOGIC
// ==========================================
function nextStep(stepId) {
    document.querySelectorAll('.onboard-step').forEach(el => el.classList.add('hidden'));
    document.getElementById(`step-${stepId}`).classList.remove('hidden');
}

// Toggle logic for the multi-select tags
document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});

// Fake Google Calendar Sync
document.getElementById('btn-sync').addEventListener('click', function() {
    this.style.display = 'none';
    const consoleEl = document.getElementById('sync-console');
    
    // Read the dropdown selection
    const sportSelectElement = document.getElementById('sport-select');
    const rawSportText = sportSelectElement.options[sportSelectElement.selectedIndex].text;
    
    setTimeout(() => { consoleEl.innerHTML = '> Fetching calendar manifests...<br>'; }, 500);
    setTimeout(() => { consoleEl.innerHTML += `> Found: Saturday Fixture for ${rawSportText}<br>`; }, 1500);
    setTimeout(() => { consoleEl.innerHTML += '> Assigning Exertion 9/10. Applying Pre-Match Glycogen Rules...<br>'; }, 2500);
    setTimeout(() => { consoleEl.innerHTML += '> Friday Fast Detected. Stripping red meat...<br>'; }, 3500);
    setTimeout(() => { 
        consoleEl.innerHTML += '<br><span class="text-gold">> Ascensus Architecture Optimized.</span>'; 
        document.getElementById('btn-enter-app').classList.remove('hidden');
    }, 4500);
});

// Enter the App
document.getElementById('btn-enter-app').addEventListener('click', function() {
    // 1. Identify Sport selected in Onboarding
    currentSportKey = document.getElementById('sport-select').value;

    // 2. Hide all sport wrappers to be safe
    document.querySelectorAll('.sport-wrapper').forEach(el => {
        el.classList.add('hidden');
    });

    // 3. Unhide ONLY the wrapper for the selected sport
    const activeWrapper = document.getElementById(`wrapper-${currentSportKey}`);
    activeWrapper.classList.remove('hidden');

    // 4. Transition from Onboarding to Main Dashboard
    document.getElementById('onboarding-flow').classList.add('hidden');
    document.getElementById('screen-main').classList.remove('hidden');

    // 5. Force the "Today" tab to render properly for the selected sport
    switchGlobalTab('today');
});

// ==========================================
// 3. TAB ROUTING ENGINE
// ==========================================
function switchGlobalTab(tabId) {
    // 1. Set Global Header Titles
    const titles = { today: 'TODAY', weekly: 'WEEKLY', events: 'EVENTS', shopping: 'SHOPPING' };
    document.getElementById('header-title').innerText = titles[tabId];
    
    if (tabId === 'today') {
        document.getElementById('header-subtitle').innerText = sportThemes[currentSportKey];
    } else if (tabId === 'weekly') {
        document.getElementById('header-subtitle').innerText = 'CNS STRAIN MATRIX';
    } else if (tabId === 'events') {
        document.getElementById('header-subtitle').innerText = 'LIFESTYLE & FIXTURES';
    } else if (tabId === 'shopping') {
        document.getElementById('header-subtitle').innerText = 'AUTOMATED PROVISIONS';
    }

    // 2. Hide ALL tabs inside the ACTIVE sport wrapper
    const activeWrapper = document.getElementById(`wrapper-${currentSportKey}`);
    activeWrapper.querySelectorAll('.tab-content').forEach(el => {
        el.classList.add('hidden');
    });
    
    // 3. Unhide the specific tab inside the active wrapper
    activeWrapper.querySelector(`#tab-${tabId}-${currentSportKey}`).classList.remove('hidden');

    // 4. Update the bottom navigation highlight
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    // Hack to find which nav item was clicked if this function was triggered programmatically 
    // or by the event object.
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    } else {
        // Fallback for programmatic trigger (like on initialize)
        document.querySelector('.nav-item').classList.add('active'); 
    }
}

// ==========================================
// 4. EXERTION SLIDER MATH (DOM MUTATION)
// ==========================================
function updateExertion(sport, val) {
    // Update the number text
    document.getElementById(`exertion-val-${sport}`).innerText = val;
    
    // Grab the DOM elements we need to mutate
    const potatoElem = document.getElementById(`shop-potatoes-${sport}`);
    // Selects the 3rd timeline row (Dinner) in the Today tab for this sport
    const dinnerRow = document.querySelector(`#tab-today-${sport} .timeline-row:nth-child(3)`);
    const dinnerTitle = dinnerRow.querySelector('.row-title');
    const dinnerBadge = dinnerRow.querySelector('.badge');

    if (val >= 8) {
        // HIGH EXERTION - APPLY CARB LOAD
        dinnerBadge.style.display = 'inline-block';
        if (sport === 'football' || sport === 'rugby') {
            potatoElem.innerText = '1.4 kg';
            dinnerTitle.innerText = '300g Wild Salmon, 400g Russet Potatoes, 150g Cabbage';
        } else {
            potatoElem.innerText = '1.1 kg';
            dinnerTitle.innerText = '250g Wild Salmon, 300g Baked Russet Potatoes, 150g Cabbage';
        }
    } else {
        // LOW EXERTION - STRIP CARB LOAD
        dinnerBadge.style.display = 'none'; // Hide the "Carb Load" badge
        if (sport === 'football' || sport === 'rugby') {
            potatoElem.innerText = '1.15 kg'; // Math: 1400g - 250g removed
            dinnerTitle.innerText = '300g Wild Salmon, 150g Russet Potatoes, 150g Cabbage';
        } else {
            potatoElem.innerText = '0.95 kg'; // Math: 1100g - 150g removed
            dinnerTitle.innerText = '250g Wild Salmon, 150g Baked Russet Potatoes, 150g Cabbage';
        }
    }
}

// ==========================================
// 5. HUD POPUPS DATA & LOGIC
// ==========================================
const hudData = {
    // --- LUNCH & DINNER (Similar across sports but mapping strictly) ---
    lunch: `
        <div class="badge badge-fast" style="margin-bottom: 16px; font-size: 12px;">✝️ FRIDAY FAST ACTIVE</div>
        <h1 style="font-size: 26px; line-height: 1.2;">Friday Seafood Protocol</h1>
        <p style="color: var(--text-muted); margin-top: 12px; font-size: 14px; line-height: 1.5;">
            Bio-available protein aligned with ancestral baseline. Red meat omitted due to strict Catholic Friday stricture. Sourdough bread provides clean, fast-digesting carbohydrates.
        </p>
        <div class="macro-grid">
            <div class="macro-card"><div class="macro-val">45g</div><div class="macro-lbl">Protein</div></div>
            <div class="macro-card"><div class="macro-val">50g</div><div class="macro-lbl">Carbs</div></div>
            <div class="macro-card"><div class="macro-val">22g</div><div class="macro-lbl">Fat</div></div>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 18px; border-radius: 16px; border: 1px solid #1a1a1a;">
            <h3 style="font-size: 13px; margin-bottom: 10px; color: #fff; letter-spacing: 0.5px; text-transform: uppercase;">Micro-Nutrient Targets Hit</h3>
            <p style="font-size: 13px; color: var(--text-muted); line-height: 1.6;">✓ Omega 3 EPA/DHA (Wild Seafood)<br>✓ Probiotic Gut Bacteria (Sauerkraut)<br>✓ Calcium (Feta Cheese)</p>
        </div>
    `,
    dinner: `
        <div class="badge badge-glycogen" style="margin-bottom: 16px; font-size: 12px;">🔋 MATCH PREP CARB LOAD</div>
        <h1 style="font-size: 26px; line-height: 1.2;">Marine Carb Load</h1>
        <p style="color: var(--text-muted); margin-top: 12px; font-size: 14px; line-height: 1.5;">
            System dynamically scaled clean starches (Russet Potatoes) to pre-saturate muscle glycogen stores for tomorrow's high-exertion match. High-grade marine fats soothe joint inflammation.
        </p>
        <div class="macro-grid">
            <div class="macro-card"><div class="macro-val">55g</div><div class="macro-lbl">Protein</div></div>
            <div class="macro-card" style="border: 1px solid var(--accent-green);">
                <div class="macro-val" style="color: var(--accent-green);">110g</div><div class="macro-lbl">Carbs</div>
            </div>
            <div class="macro-card"><div class="macro-val">28g</div><div class="macro-lbl">Fat</div></div>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 18px; border-radius: 16px; border: 1px solid #1a1a1a;">
            <h3 style="font-size: 13px; margin-bottom: 10px; color: #fff; letter-spacing: 0.5px; text-transform: uppercase;">Micro-Nutrient Targets Hit</h3>
            <p style="font-size: 13px; color: var(--text-muted); line-height: 1.6;">✓ Potassium & Magnesium (Potatoes)<br>✓ Vitamin C (Cabbage)<br>✓ Astaxanthin (Wild Salmon)</p>
        </div>
    `,
    
    // --- SPORT SPECIFIC WORKOUTS ---
    football_workout: `
        <div class="badge badge-fast" style="margin-bottom: 16px; font-size: 12px;">PHYSICAL PROTOCOL</div>
        <h1 style="font-size: 26px; line-height: 1.2;">24-Hour System Wake</h1>
        <div class="video-player">
            <div class="play-btn">▶</div>
            <span style="position: absolute; bottom: 12px; left: 16px; font-size: 12px; font-weight: 600; color: #fff;">Drill: Vertical Squat Jumps</span>
        </div>
        <h3 style="font-size: 14px; margin-bottom: 12px; letter-spacing: 0.5px; text-transform: uppercase;">Coached Cues</h3>
        <ul style="color: var(--text-muted); font-size: 14px; padding-left: 20px; line-height: 1.7;">
            <li>Explode up with absolute maximal vertical intent.</li>
            <li>Land softly, sink deep, and hold for 2 seconds before the next rep.</li>
            <li>Keep full tracksuits on to maintain core temperature.</li>
        </ul>
    `,
    basketball_workout: `
        <div class="badge badge-fast" style="margin-bottom: 16px; font-size: 12px;">PHYSICAL PROTOCOL</div>
        <h1 style="font-size: 26px; line-height: 1.2;">Velocity & Reactivity Flash</h1>
        <div class="video-player">
            <div class="play-btn">▶</div>
            <span style="position: absolute; bottom: 12px; left: 16px; font-size: 12px; font-weight: 600; color: #fff;">Drill: Overhead Scoop Toss</span>
        </div>
        <h3 style="font-size: 14px; margin-bottom: 12px; letter-spacing: 0.5px; text-transform: uppercase;">Coached Cues</h3>
        <ul style="color: var(--text-muted); font-size: 14px; padding-left: 20px; line-height: 1.7;">
            <li>Drop hips low, scoop the med ball, and launch it straight up.</li>
            <li>Speed Ladder: Forward/lateral fast-stepping with maximum foot speed.</li>
        </ul>
    `,
    rugby_workout: `
        <div class="badge badge-fast" style="margin-bottom: 16px; font-size: 12px;">PHYSICAL PROTOCOL</div>
        <h1 style="font-size: 26px; line-height: 1.2;">Grip & Neck Isometrics</h1>
        <div class="video-player">
            <div class="play-btn">▶</div>
            <span style="position: absolute; bottom: 12px; left: 16px; font-size: 12px; font-weight: 600; color: #fff;">Drill: Neck Iso Holds</span>
        </div>
        <h3 style="font-size: 14px; margin-bottom: 12px; letter-spacing: 0.5px; text-transform: uppercase;">Coached Cues</h3>
        <ul style="color: var(--text-muted); font-size: 14px; padding-left: 20px; line-height: 1.7;">
            <li>Hold neck isometrics 15 seconds per direction against hand resistance.</li>
            <li>Use wrist roller to pump forearms for tackle binding preparation.</li>
            <li>Builds stable posture to support cervical spine in collision.</li>
        </ul>
    `,
    racket_workout: `
        <div class="badge badge-fast" style="margin-bottom: 16px; font-size: 12px;">PHYSICAL PROTOCOL</div>
        <h1 style="font-size: 26px; line-height: 1.2;">Core & Kinetic Wake</h1>
        <div class="video-player">
            <div class="play-btn">▶</div>
            <span style="position: absolute; bottom: 12px; left: 16px; font-size: 12px; font-weight: 600; color: #fff;">Drill: Rotational Wall Toss</span>
        </div>
        <h3 style="font-size: 14px; margin-bottom: 12px; letter-spacing: 0.5px; text-transform: uppercase;">Coached Cues</h3>
        <ul style="color: var(--text-muted); font-size: 14px; padding-left: 20px; line-height: 1.7;">
            <li>Stand sideways to wall, drop to athletic stance, launch ball with pure hip turn.</li>
            <li>Builds rapid rotational core activation without fatigue.</li>
            <li>Single-leg wobble board to activate deep foot stabilizers.</li>
        </ul>
    `
};

function openHud(key) {
    const contentDiv = document.getElementById('hud-content');
    
    // Route lunch/dinner to the generic marine protocols, route workouts specifically
    if (key.includes('lunch')) contentDiv.innerHTML = hudData.lunch;
    else if (key.includes('dinner')) contentDiv.innerHTML = hudData.dinner;
    else contentDiv.innerHTML = hudData[key]; // Fetches 'football_workout', 'rugby_workout', etc.

    document.getElementById('hud-overlay').classList.add('active');
    document.getElementById('hud-sheet').classList.add('active');
}

function closeHud() {
    document.getElementById('hud-overlay').classList.remove('active');
    document.getElementById('hud-sheet').classList.remove('active');
}

// Click background to close HUD
document.getElementById('hud-overlay').addEventListener('click', closeHud);