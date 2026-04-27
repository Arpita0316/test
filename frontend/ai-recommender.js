// ═══════════════════════════════════════════════════════════════
// SWADESH AI FOOD RECOMMENDER
// Drop this script tag anywhere after data.js:
//   <script src="ai-recommender.js"></script>
// ═══════════════════════════════════════════════════════════════

(function () {
  // ── Inject styles ──────────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

    #ai-fab {
      position: fixed;
      bottom: 28px;
      right: 28px;
      z-index: 9000;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff6b35, #f7c59f);
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 24px rgba(255,107,53,0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      transition: transform 0.2s, box-shadow 0.2s;
      animation: ai-pulse 2.5s infinite;
    }
    #ai-fab:hover { transform: scale(1.1); box-shadow: 0 8px 32px rgba(255,107,53,0.55); }
    @keyframes ai-pulse {
      0%,100% { box-shadow: 0 4px 24px rgba(255,107,53,0.45); }
      50% { box-shadow: 0 4px 36px rgba(255,107,53,0.7); }
    }
    #ai-fab-tooltip {
      position: fixed;
      bottom: 96px;
      right: 28px;
      z-index: 9000;
      background: #1a1a1a;
      color: #fff;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      padding: 8px 14px;
      border-radius: 20px;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transform: translateY(6px);
      transition: opacity 0.3s, transform 0.3s;
    }
    #ai-fab:hover + #ai-fab-tooltip { opacity: 1; transform: translateY(0); }

    #ai-overlay {
      position: fixed;
      inset: 0;
      background: rgba(10,10,10,0.6);
      backdrop-filter: blur(6px);
      z-index: 9100;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    #ai-overlay.open { display: flex; }

    #ai-panel {
      background: #0f0f0f;
      border: 1px solid #2a2a2a;
      border-radius: 24px;
      width: 100%;
      max-width: 480px;
      max-height: 90vh;
      overflow-y: auto;
      font-family: 'DM Sans', sans-serif;
      position: relative;
      box-shadow: 0 32px 80px rgba(0,0,0,0.6);
      animation: ai-panel-in 0.35s cubic-bezier(0.34,1.56,0.64,1);
    }
    @keyframes ai-panel-in {
      from { opacity: 0; transform: scale(0.88) translateY(20px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }

    #ai-panel-header {
      padding: 28px 28px 20px;
      border-bottom: 1px solid #1e1e1e;
      position: sticky;
      top: 0;
      background: #0f0f0f;
      z-index: 1;
      border-radius: 24px 24px 0 0;
    }
    .ai-close {
      position: absolute;
      top: 20px;
      right: 20px;
      background: #1e1e1e;
      border: none;
      color: #888;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s, color 0.2s;
    }
    .ai-close:hover { background: #2a2a2a; color: #fff; }

    .ai-header-icon { font-size: 32px; margin-bottom: 10px; }
    .ai-header-title {
      font-family: 'Syne', sans-serif;
      font-size: 22px;
      font-weight: 800;
      color: #fff;
      margin: 0 0 4px;
    }
    .ai-header-sub { font-size: 13px; color: #666; margin: 0; }

    #ai-panel-body { padding: 24px 28px 28px; }

    /* Steps */
    .ai-step { display: none; }
    .ai-step.active { display: block; animation: ai-step-in 0.3s ease; }
    @keyframes ai-step-in {
      from { opacity: 0; transform: translateX(16px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    .ai-question {
      font-size: 15px;
      font-weight: 500;
      color: #e0e0e0;
      margin: 0 0 16px;
      line-height: 1.5;
    }

    .ai-options {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 20px;
    }
    .ai-option {
      background: #1a1a1a;
      border: 1.5px solid #2a2a2a;
      border-radius: 14px;
      padding: 14px 12px;
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s, transform 0.15s;
      text-align: center;
    }
    .ai-option:hover { border-color: #ff6b35; background: #1e1510; transform: translateY(-2px); }
    .ai-option.selected { border-color: #ff6b35; background: #1e1510; }
    .ai-option-icon { font-size: 24px; margin-bottom: 6px; }
    .ai-option-label { font-size: 13px; color: #ccc; font-weight: 500; }

    .ai-btn {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #ff6b35, #ff8c42);
      border: none;
      border-radius: 14px;
      color: #fff;
      font-family: 'Syne', sans-serif;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.15s;
      letter-spacing: 0.3px;
    }
    .ai-btn:hover { opacity: 0.92; transform: translateY(-1px); }
    .ai-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

    /* Progress bar */
    .ai-progress {
      display: flex;
      gap: 6px;
      margin-bottom: 24px;
    }
    .ai-progress-dot {
      flex: 1;
      height: 3px;
      border-radius: 2px;
      background: #2a2a2a;
      transition: background 0.3s;
    }
    .ai-progress-dot.done { background: #ff6b35; }

    /* Loading */
    .ai-loading {
      text-align: center;
      padding: 32px 0;
    }
    .ai-loading-emoji {
      font-size: 40px;
      animation: ai-bounce 0.8s infinite alternate;
      display: block;
      margin-bottom: 16px;
    }
    @keyframes ai-bounce {
      from { transform: translateY(0); }
      to   { transform: translateY(-12px); }
    }
    .ai-loading-text { color: #888; font-size: 14px; }
    .ai-loading-dots::after {
      content: '';
      animation: ai-dots 1.2s infinite;
    }
    @keyframes ai-dots {
      0%   { content: ''; }
      33%  { content: '.'; }
      66%  { content: '..'; }
      100% { content: '...'; }
    }

    /* Results */
    .ai-results-intro {
      font-size: 13px;
      color: #888;
      margin-bottom: 16px;
      line-height: 1.6;
    }
    .ai-rec-card {
      background: #1a1a1a;
      border: 1px solid #2a2a2a;
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 12px;
      display: flex;
      gap: 14px;
      align-items: flex-start;
      transition: border-color 0.2s, transform 0.15s;
      cursor: pointer;
      text-decoration: none;
    }
    .ai-rec-card:hover { border-color: #ff6b35; transform: translateY(-2px); }
    .ai-rec-img {
      width: 72px;
      height: 72px;
      border-radius: 12px;
      object-fit: cover;
      flex-shrink: 0;
    }
    .ai-rec-info { flex: 1; min-width: 0; }
    .ai-rec-name {
      font-family: 'Syne', sans-serif;
      font-size: 15px;
      font-weight: 700;
      color: #fff;
      margin: 0 0 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ai-rec-rest { font-size: 12px; color: #ff6b35; margin-bottom: 4px; }
    .ai-rec-desc { font-size: 12px; color: #666; line-height: 1.4; margin-bottom: 8px; }
    .ai-rec-footer { display: flex; align-items: center; justify-content: space-between; }
    .ai-rec-price { font-size: 14px; font-weight: 600; color: #fff; }
    .ai-rec-reason {
      font-size: 11px;
      color: #888;
      background: #222;
      padding: 3px 8px;
      border-radius: 20px;
    }

    .ai-restart {
      background: none;
      border: 1px solid #2a2a2a;
      color: #888;
      padding: 10px;
      border-radius: 12px;
      width: 100%;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      cursor: pointer;
      margin-top: 8px;
      transition: border-color 0.2s, color 0.2s;
    }
    .ai-restart:hover { border-color: #ff6b35; color: #ff6b35; }

    .ai-error {
      text-align: center;
      padding: 24px 0;
      color: #888;
      font-size: 14px;
    }
    .ai-error-icon { font-size: 36px; margin-bottom: 12px; }
  `;
  document.head.appendChild(style);

  // ── Inject HTML ────────────────────────────────────────────
  const html = `
    <button id="ai-fab" title="Get AI food recommendations">✨</button>
    <div id="ai-fab-tooltip">AI Food Recommender</div>

    <div id="ai-overlay">
      <div id="ai-panel">
        <div id="ai-panel-header">
          <button class="ai-close" onclick="AIRecommender.close()">×</button>
          <div class="ai-header-icon">🤖</div>
          <h2 class="ai-header-title">AI Food Match</h2>
          <p class="ai-header-sub">Tell me your vibe — I'll find your perfect meal</p>
        </div>
        <div id="ai-panel-body">
          <div class="ai-progress" id="ai-progress">
            <div class="ai-progress-dot" id="ai-dot-0"></div>
            <div class="ai-progress-dot" id="ai-dot-1"></div>
            <div class="ai-progress-dot" id="ai-dot-2"></div>
            <div class="ai-progress-dot" id="ai-dot-3"></div>
          </div>

          <!-- Step 0: Mood -->
          <div class="ai-step active" id="ai-step-0">
            <p class="ai-question">How are you feeling right now? 🌟</p>
            <div class="ai-options">
              <div class="ai-option" data-val="happy and celebratory" onclick="AIRecommender.pick(this,0)">
                <div class="ai-option-icon">🥳</div>
                <div class="ai-option-label">Celebratory</div>
              </div>
              <div class="ai-option" data-val="tired and need comfort food" onclick="AIRecommender.pick(this,0)">
                <div class="ai-option-icon">😴</div>
                <div class="ai-option-label">Need Comfort</div>
              </div>
              <div class="ai-option" data-val="hungry and want something filling" onclick="AIRecommender.pick(this,0)">
                <div class="ai-option-icon">😋</div>
                <div class="ai-option-label">Very Hungry</div>
              </div>
              <div class="ai-option" data-val="health conscious and light" onclick="AIRecommender.pick(this,0)">
                <div class="ai-option-icon">🥗</div>
                <div class="ai-option-label">Eating Light</div>
              </div>
              <div class="ai-option" data-val="adventurous and want to try something new" onclick="AIRecommender.pick(this,0)">
                <div class="ai-option-icon">🌍</div>
                <div class="ai-option-label">Adventurous</div>
              </div>
              <div class="ai-option" data-val="want something sweet and indulgent" onclick="AIRecommender.pick(this,0)">
                <div class="ai-option-icon">🍰</div>
                <div class="ai-option-label">Sweet Tooth</div>
              </div>
            </div>
            <button class="ai-btn" id="ai-next-0" onclick="AIRecommender.next(1)" disabled>Next →</button>
          </div>

          <!-- Step 1: Spice -->
          <div class="ai-step" id="ai-step-1">
            <p class="ai-question">What's your spice level? 🌶️</p>
            <div class="ai-options">
              <div class="ai-option" data-val="mild and not spicy" onclick="AIRecommender.pick(this,1)">
                <div class="ai-option-icon">😌</div>
                <div class="ai-option-label">Mild</div>
              </div>
              <div class="ai-option" data-val="medium spice" onclick="AIRecommender.pick(this,1)">
                <div class="ai-option-icon">🌶️</div>
                <div class="ai-option-label">Medium</div>
              </div>
              <div class="ai-option" data-val="very spicy and bold flavors" onclick="AIRecommender.pick(this,1)">
                <div class="ai-option-icon">🔥</div>
                <div class="ai-option-label">Spicy!</div>
              </div>
              <div class="ai-option" data-val="no preference on spice" onclick="AIRecommender.pick(this,1)">
                <div class="ai-option-icon">🤷</div>
                <div class="ai-option-label">No Preference</div>
              </div>
            </div>
            <button class="ai-btn" id="ai-next-1" onclick="AIRecommender.next(2)" disabled>Next →</button>
          </div>

          <!-- Step 2: Diet -->
          <div class="ai-step" id="ai-step-2">
            <p class="ai-question">Any dietary preference? 🌿</p>
            <div class="ai-options">
              <div class="ai-option" data-val="vegetarian only" onclick="AIRecommender.pick(this,2)">
                <div class="ai-option-icon">🥦</div>
                <div class="ai-option-label">Vegetarian</div>
              </div>
              <div class="ai-option" data-val="non-vegetarian is fine" onclick="AIRecommender.pick(this,2)">
                <div class="ai-option-icon">🍗</div>
                <div class="ai-option-label">Non-Veg OK</div>
              </div>
              <div class="ai-option" data-val="seafood preferred" onclick="AIRecommender.pick(this,2)">
                <div class="ai-option-icon">🦐</div>
                <div class="ai-option-label">Seafood</div>
              </div>
              <div class="ai-option" data-val="no dietary restriction" onclick="AIRecommender.pick(this,2)">
                <div class="ai-option-icon">🍽️</div>
                <div class="ai-option-label">Anything!</div>
              </div>
            </div>
            <button class="ai-btn" id="ai-next-2" onclick="AIRecommender.next(3)" disabled>Next →</button>
          </div>

          <!-- Step 3: Budget -->
          <div class="ai-step" id="ai-step-3">
            <p class="ai-question">What's your budget per dish? 💰</p>
            <div class="ai-options">
              <div class="ai-option" data-val="under ₹150, budget friendly" onclick="AIRecommender.pick(this,3)">
                <div class="ai-option-icon">🪙</div>
                <div class="ai-option-label">Under ₹150</div>
              </div>
              <div class="ai-option" data-val="between ₹150 and ₹400" onclick="AIRecommender.pick(this,3)">
                <div class="ai-option-icon">💵</div>
                <div class="ai-option-label">₹150 – ₹400</div>
              </div>
              <div class="ai-option" data-val="between ₹400 and ₹700, premium" onclick="AIRecommender.pick(this,3)">
                <div class="ai-option-icon">💳</div>
                <div class="ai-option-label">₹400 – ₹700</div>
              </div>
              <div class="ai-option" data-val="above ₹700, fine dining" onclick="AIRecommender.pick(this,3)">
                <div class="ai-option-icon">💎</div>
                <div class="ai-option-label">₹700+</div>
              </div>
            </div>
            <button class="ai-btn" id="ai-next-3" onclick="AIRecommender.getRecommendations()" disabled>✨ Find My Food</button>
          </div>

          <!-- Step 4: Loading -->
          <div class="ai-step" id="ai-step-loading">
            <div class="ai-loading">
              <span class="ai-loading-emoji">🍳</span>
              <div style="font-size:16px;font-weight:600;color:#fff;margin-bottom:8px">Finding your perfect meal</div>
              <div class="ai-loading-text ai-loading-dots">Analysing your preferences</div>
            </div>
          </div>

          <!-- Step 5: Results -->
          <div class="ai-step" id="ai-step-results">
            <p class="ai-results-intro" id="ai-results-intro"></p>
            <div id="ai-results-list"></div>
            <button class="ai-restart" onclick="AIRecommender.restart()">↩ Start over</button>
          </div>

          <!-- Step 6: Error -->
          <div class="ai-step" id="ai-step-error">
            <div class="ai-error">
              <div class="ai-error-icon">😕</div>
              <div style="color:#ccc;margin-bottom:12px">Couldn't get recommendations right now</div>
              <button class="ai-restart" onclick="AIRecommender.restart()">Try again</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);

  // ── FAB click ──────────────────────────────────────────────
  document.getElementById('ai-fab').addEventListener('click', () => AIRecommender.open());
  document.getElementById('ai-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('ai-overlay')) AIRecommender.close();
  });

  // ── Build flat dish list from MENUS + RESTAURANTS ──────────
  function getAllDishes() {
    const dishes = [];
    if (typeof MENUS === 'undefined' || typeof RESTAURANTS === 'undefined') return dishes;
    Object.entries(MENUS).forEach(([restId, menu]) => {
      const rest = Object.values(RESTAURANTS).flat().find(r => r.id === restId);
      if (!rest) return;
      Object.entries(menu).forEach(([cat, items]) => {
        items.forEach(dish => {
          dishes.push({ ...dish, restId, restName: rest.name, category: cat });
        });
      });
    });
    return dishes;
  }

  // ── Main controller ────────────────────────────────────────
  window.AIRecommender = {
    answers: ['', '', '', ''],

    open() {
      document.getElementById('ai-overlay').classList.add('open');
    },

    close() {
      document.getElementById('ai-overlay').classList.remove('open');
    },

    pick(el, step) {
      el.closest('.ai-options').querySelectorAll('.ai-option').forEach(o => o.classList.remove('selected'));
      el.classList.add('selected');
      this.answers[step] = el.dataset.val;
      document.getElementById('ai-next-' + step).disabled = false;
      // Update progress
      document.getElementById('ai-dot-' + step).classList.add('done');
    },

    next(step) {
      document.querySelectorAll('.ai-step').forEach(s => s.classList.remove('active'));
      document.getElementById('ai-step-' + step).classList.add('active');
    },

    restart() {
      this.answers = ['', '', '', ''];
      document.querySelectorAll('.ai-step').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.ai-option').forEach(o => o.classList.remove('selected'));
      document.querySelectorAll('[id^="ai-next-"]').forEach(b => b.disabled = true);
      document.querySelectorAll('.ai-progress-dot').forEach(d => d.classList.remove('done'));
      document.getElementById('ai-step-0').classList.add('active');
    },

    async getRecommendations() {
      // show loading
      document.querySelectorAll('.ai-step').forEach(s => s.classList.remove('active'));
      document.getElementById('ai-step-loading').classList.add('active');

      // Animate loading emojis
      const emojis = ['🍳','🍛','🔍','🍽️','✨'];
      let ei = 0;
      const emojiEl = document.querySelector('.ai-loading-emoji');
      const emojiInterval = setInterval(() => {
        emojiEl.textContent = emojis[ei++ % emojis.length];
      }, 700);

      const dishes = getAllDishes();
      const dishList = dishes.map(d =>
        `[${d.id}] ${d.name} (${d.restName}, ₹${d.price}, ${d.veg ? 'veg' : 'non-veg'}, ${d.category}): ${d.desc}`
      ).join('\n');

      const prompt = `You are a food recommendation AI for Swadesh, an Indian food delivery app.

User preferences:
- Mood: ${this.answers[0]}
- Spice level: ${this.answers[1]}
- Diet: ${this.answers[2]}
- Budget: ${this.answers[3]}

Available dishes:
${dishList}

Based on the user's preferences, recommend exactly 3 dishes from the list above that best match.
Respond ONLY with a valid JSON object in this exact format, no extra text:
{
  "intro": "A warm 1-sentence intro about why these dishes match (max 20 words)",
  "recommendations": [
    {
      "id": "dish id from the list",
      "reason": "3-5 word reason why it matches"
    }
  ]
}`;

      try {
        const GEMINI_KEY = 'AIzaSyCotO7dYlM-FyqCf-uAHHtXHqSKk7w3Gf4';
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.7, maxOutputTokens: 1000 }
            })
          }
        );

        clearInterval(emojiInterval);
        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text.trim();

        let parsed;
        try {
          parsed = JSON.parse(text);
        } catch {
          const match = text.match(/\{[\s\S]*\}/);
          if (match) parsed = JSON.parse(match[0]);
          else throw new Error('Could not parse JSON');
        }

        // Render results
        const allDishes = getAllDishes();
        const resultHTML = parsed.recommendations.map(rec => {
          const dish = allDishes.find(d => d.id === rec.id);
          if (!dish) return '';
          return `
            <a class="ai-rec-card" href="menu.html?id=${dish.restId}" onclick="AIRecommender.close()">
              <img class="ai-rec-img" src="${dish.img}" alt="${dish.name}"
                onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=60'">
              <div class="ai-rec-info">
                <div class="ai-rec-name">${dish.name}</div>
                <div class="ai-rec-rest">${dish.restName}</div>
                <div class="ai-rec-desc">${dish.desc}</div>
                <div class="ai-rec-footer">
                  <div class="ai-rec-price">₹${dish.price}</div>
                  <div class="ai-rec-reason">${rec.reason}</div>
                </div>
              </div>
            </a>
          `;
        }).join('');

        document.getElementById('ai-results-intro').textContent = parsed.intro;
        document.getElementById('ai-results-list').innerHTML = resultHTML;
        document.querySelectorAll('.ai-step').forEach(s => s.classList.remove('active'));
        document.getElementById('ai-step-results').classList.add('active');

      } catch (err) {
        clearInterval(emojiInterval);
        console.error('AI Recommender error:', err);
        document.querySelectorAll('.ai-step').forEach(s => s.classList.remove('active'));
        document.getElementById('ai-step-error').classList.add('active');
      }
    }
  };
})(); 