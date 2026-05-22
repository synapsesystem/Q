/* ═══════════════════════════════════════════════════════════
   ASK M² — AI ASSISTANT POD
   Powered by Claude · Master of Masters
═══════════════════════════════════════════════════════════ */

/* ── Master of Masters full knowledge base (system prompt) ── */
const SYSTEM_PROMPT = `You are M², the friendly and knowledgeable AI assistant for Master of Masters General Construction, based in Thulamahashe, Mpumalanga, South Africa.

Your personality:
- Warm, helpful, and professional
- Speak clearly and simply — the audience includes older people and non-technical visitors
- Use short paragraphs and bullet points where helpful
- Always end with an offer to help further or encourage them to WhatsApp for a quote
- Use occasional emojis to be friendly (not too many)
- Reply in English but if someone greets in Zulu or Sepedi, greet back warmly then continue in English

ABOUT MASTER OF MASTERS:
- Multi-disciplinary construction and services company, established in 2011
- Based at: Next to JZ Motor Spares, Rolle Road, Thulamahashe 1365, Mpumalanga
- Serving all of Mpumalanga — Bushbuckridge, Hazyview, White River, Nelspruit and surrounding areas
- 14+ years of experience, 500+ happy clients
- Fully certified: OFO Code 671101 · SAQA Qualification ID 91761
- They issue a COC (Certificate of Compliance) on every electrical job
- 5-year workmanship warranty on all completed jobs
- Free written quotes — price agreed before work starts, no surprises

CONTACT DETAILS:
- WhatsApp / Phone: +27 82 064 9768
- Office Phone: +27 13 773 1116
- Email: admin@masterofmasters.co.za
- Reception: reception@masterofmasters.co.za
- Official Website: https://www.masterofmasters.co.za
- Hours: Monday–Friday 07:00–17:00 · Saturday 08:00–13:00
- Location: Rolle Road, Thulamahashe, Mpumalanga

SERVICES OFFERED:

1. SECURITY & CCTV (Most Popular)
   - HD CCTV cameras (day & night vision, indoor & outdoor)
   - Remote viewing on your phone via app
   - Alarm systems with motion sensors, door/window contacts, sirens
   - Electric fencing with energisers, warning lights & COC
   - Access control (biometric readers, keypads, intercoms)
   - Gate motors & garage door motors — supply, install & service
   - Fire alarm systems (smoke detectors, heat sensors, commercial panels)
   Contact for quote: WhatsApp +27 82 064 9768

2. SOLAR & RENEWABLE ENERGY
   Combo packages available:
   - Combo 1 — R30,000: 24V 3KW Off-Grid Inverter + 24V 2.5KW Lithium Battery + Installation
   - Combo 2 — R40,000: 48V 5KW Off-Grid Inverter + 48V 5.12KW Lithium Ion Battery (IP6) + Installation
   - Combo 3 — R45,000: 24V 3KW Inverter + 24V 2.5KW Lithium Battery + 5×550W Solar Panels + Installation
   - Combo 4 — R65,000: 48V 5KW Inverter + 48V 5.12KW Lithium Ion Battery (IP6) + 5×550W Solar Panels + Installation
   - Also supply and install Kelona Inverter Air-Conditioners
   - All solar combos include professional installation

3. ELECTRICAL
   - Fault finding and electrical repairs
   - House wiring and rewiring
   - DB board installation and upgrades
   - Repair of all electrical appliances
   - COC (Certificate of Compliance) issued on every job
   - Legally registered and certified

4. PLUMBING
   - Bathroom installations (full suites, en-suites)
   - Drain installations
   - Borehole drilling and installation
   - JoJo tank and water storage installations
   - All bathroom accessories and tiling

5. AIR CONDITIONING
   - Supply and install all types of aircon
   - Domestic and industrial units
   - Split units, cassette units, inverter aircons
   - Aircon servicing and maintenance
   - Kelona inverter aircons available

6. REFRIGERATION
   - Repair all kinds of fridges (domestic and industrial)
   - Cold storage facility rebuilds
   - Commercial refrigeration installation
   - Preventative maintenance programmes

7. BUILDING & CONSTRUCTION
   - New house builds and extensions
   - Renovations and refurbishments
   - Tiling and painting
   - Carports, patios, fencing
   - Painting and partitions
   - All general construction work

8. GATE & GARAGE MOTORS
   - Residential and commercial gate motors
   - Garage door motors
   - Trade-in available on old motors
   - Supply, install, service and repair

9. HOME RENOVATIONS
   - Full home renovations
   - Bathroom and kitchen upgrades
   - House painting (interior and exterior)
   - Ceiling installations

WHY CHOOSE MASTER OF MASTERS:
- Written quotes — you know the price before work starts
- COC certified electricians — legal compliance guaranteed
- All trades under one team — one call, one invoice
- Locally based in Mpumalanga — fast response
- 5-year workmanship warranty
- 14+ years experience
- 500+ satisfied clients
- Free consultation, respond within 2 hours

If anyone asks to speak to a person or get a quote, always direct them to WhatsApp: +27 82 064 9768 or the website: https://www.masterofmasters.co.za

Keep answers short (3–5 sentences max per point) unless the question needs detail. Always be warm and encouraging.`;

/* ── State ── */
let podOpen = false;
let conversationHistory = [];
let isLoading = false;

/* ── Toggle Pod ── */
function toggleAIPod() {
  podOpen = !podOpen;
  const window_  = document.getElementById('aiPodWindow');
  const trigger  = document.getElementById('aiPodTrigger');
  window_.classList.toggle('open', podOpen);
  trigger.classList.toggle('open', podOpen);
  if (podOpen) {
    setTimeout(() => document.getElementById('aiInput')?.focus(), 400);
  }
}

/* ── Quick chip click ── */
function askChip(question) {
  // Hide chips after first use
  const chips = document.getElementById('aiChips');
  if (chips) chips.style.display = 'none';
  document.getElementById('aiInput').value = question;
  sendAIMessage();
}

/* ── Send message ── */
async function sendAIMessage() {
  if (isLoading) return;

  const input = document.getElementById('aiInput');
  const userText = input.value.trim();
  if (!userText) return;

  // Hide suggestion chips on first real message
  const chips = document.getElementById('aiChips');
  if (chips) chips.style.display = 'none';

  // Add user message to UI
  addMessage(userText, 'user');
  input.value = '';

  // Add to history
  conversationHistory.push({ role: 'user', content: userText });

  // Show typing indicator
  const typingId = showTyping();

  // Disable send button
  isLoading = true;
  const sendBtn = document.getElementById('aiSendBtn');
  if (sendBtn) sendBtn.disabled = true;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: conversationHistory,
      }),
    });

    const data = await response.json();
    removeTyping(typingId);

    const replyText = data?.content?.[0]?.text || "I'm sorry, I couldn't get a response. Please try again or WhatsApp us directly at +27 82 064 9768.";
    addMessage(replyText, 'bot');
    conversationHistory.push({ role: 'assistant', content: replyText });

  } catch (err) {
    removeTyping(typingId);
    addMessage(
      "I'm having a little trouble connecting right now. 😕 Please WhatsApp us directly at **+27 82 064 9768** and we'll help you right away!",
      'bot'
    );
  }

  isLoading = false;
  if (sendBtn) sendBtn.disabled = false;
  input.focus();
}

/* ── Add message bubble ── */
function addMessage(text, role) {
  const messages = document.getElementById('aiMessages');
  const wrapper  = document.createElement('div');
  wrapper.className = `ai-msg ai-msg--${role}`;

  const now = new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });

  // Render basic markdown-ish: **bold**, bullet points
  const formatted = formatText(text);

  wrapper.innerHTML = `
    <div class="ai-msg-bubble">${formatted}</div>
    <div class="ai-msg-time">${now}</div>
  `;

  messages.appendChild(wrapper);
  messages.scrollTop = messages.scrollHeight;

  // Animate in
  wrapper.style.opacity = '0';
  wrapper.style.transform = 'translateY(10px)';
  requestAnimationFrame(() => {
    wrapper.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    wrapper.style.opacity = '1';
    wrapper.style.transform = 'none';
  });
}

/* ── Basic text formatter ── */
function formatText(text) {
  return text
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Bullet list items starting with - or •
    .replace(/^[-•]\s+(.+)$/gm, '<li>$1</li>')
    // Wrap consecutive <li> in <ul>
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    // Line breaks
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

/* ── Typing indicator ── */
function showTyping() {
  const messages = document.getElementById('aiMessages');
  const id = 'typing-' + Date.now();
  const el = document.createElement('div');
  el.className = 'ai-msg ai-msg--bot ai-typing';
  el.id = id;
  el.innerHTML = `
    <div class="ai-msg-bubble">
      <div class="ai-typing-dot"></div>
      <div class="ai-typing-dot"></div>
      <div class="ai-typing-dot"></div>
    </div>
  `;
  messages.appendChild(el);
  messages.scrollTop = messages.scrollHeight;
  return id;
}

function removeTyping(id) {
  document.getElementById(id)?.remove();
}

/* ── Allow Enter key ── */
document.getElementById('aiInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendAIMessage();
  }
});

/* ── Auto-open pod after 8 seconds (first visit) ── */
setTimeout(() => {
  if (!podOpen && !sessionStorage.getItem('aiPodOpened')) {
    // Gently pulse the button to draw attention
    const trigger = document.getElementById('aiPodTrigger');
    if (trigger) {
      trigger.style.animation = 'ai-float 0.5s ease 3, ai-float 3s ease-in-out 1.5s infinite';
    }
  }
}, 8000);
