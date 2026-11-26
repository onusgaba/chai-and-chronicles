/**
 * ============================================================================
 * CHAI & CHRONICLES — WEBSITE ASSISTANT CHATBOT
 * ============================================================================
 * A lightweight, rule-based chat widget that helps visitors navigate the site,
 * find menu items, get contact info, and answers common questions.
 * No external API needed — runs 100% client-side.
 *
 * CAFE OWNER: Edit the RESPONSES object below to customise answers.
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     KNOWLEDGE BASE — edit these to match your cafe
     -------------------------------------------------------------------------- */
  const BOT_NAME = 'Chai Bot';
  const BOT_AVATAR = '🍵';
  const GREETING = "Namaste! 🙏 I'm your Chai & Chronicles assistant. How can I help you today?";

  const QUICK_REPLIES = [
    { label: '📋 View Menu', value: 'menu' },
    { label: '📞 Contact Us', value: 'contact' },
    { label: '🕐 Opening Hours', value: 'hours' },
    { label: '📍 Location', value: 'location' },
    { label: '🛒 Order Online', value: 'order' },
    { label: '📖 Our Story', value: 'story' }
  ];

  /* Keywords → response mapping. The bot checks user input against these. */
  const RESPONSES = [
    {
      keywords: ['menu', 'food', 'dish', 'eat', 'drink', 'chai', 'tea', 'coffee', 'snack', 'biryani', 'samosa', 'thali', 'dessert', 'sweet', 'price', 'rate', 'cost'],
      answer: "🍽️ We have a delicious menu with 50+ items — Chai & Beverages, Snacks, Mains, and Desserts! Prices range from ₹35 to ₹420.\n\n👉 <a href='menu.html'>View Full Menu</a>\n\nLooking for something specific? Ask me about any dish!"
    },
    {
      keywords: ['hour', 'time', 'open', 'close', 'timing', 'when', 'schedule'],
      answer: "🕐 We're open <strong>Monday – Sunday, 8:00 AM – 11:00 PM</strong>.\n\nWe serve breakfast, lunch, evening chai, and dinner. Come anytime!"
    },
    {
      keywords: ['location', 'address', 'where', 'direction', 'find', 'reach', 'map'],
      answer: "📍 We're located at <strong>Miami Town, Near Bully Center, Lunow</strong>.\n\nJust look for the marigold-draped entrance and the aroma of masala chai! ☕"
    },
    {
      keywords: ['contact', 'phone', 'call', 'number', 'whatsapp', 'email', 'reach'],
      answer: "📞 You can reach us at:\n\n• <strong>Phone:</strong> <a href='tel:+91999999999'>+91 99999 9999</a>\n• <strong>WhatsApp:</strong> <a href='https://wa.me/91999999999' target='_blank'>Chat on WhatsApp</a>\n• <strong>Email:</strong> hello@chaiandchronicles.com\n\n👉 <a href='contact.html'>Contact Page</a>"
    },
    {
      keywords: ['order', 'delivery', 'zomato', 'swiggy', 'online', 'deliver'],
      answer: "🛒 You can order online through:\n\n• <a href='https://www.zomato.com/chaiandchronicles' target='_blank'>🟥 Zomato</a>\n• <a href='https://www.swiggy.com/chaiandchronicles' target='_blank'>🟧 Swiggy</a>\n\nOr call us directly at <a href='tel:+91999999999'>+91 99999 9999</a> for pickup!"
    },
    {
      keywords: ['book', 'reserve', 'table', 'reservation', 'seat', 'booking'],
      answer: "🪑 Want to reserve a table? You can:\n\n• Fill out our <a href='contact.html'>Reservation Form</a>\n• Call us: <a href='tel:+91999999999'>+91 99999 9999</a>\n• WhatsApp: <a href='https://wa.me/91999999999?text=Hi!%20I%20want%20to%20book%20a%20table' target='_blank'>Book via WhatsApp</a>\n\nWe recommend booking for weekends and Friday poetry nights! 🎤"
    },
    {
      keywords: ['story', 'about', 'history', 'founder', 'who', 'started', 'origin', 'brand'],
      answer: "📖 Chai & Chronicles was born from a love for old-world Indian cafes — the kind where chai, stories, and conversations brew together.\n\n👉 <a href='about.html'>Read Our Full Story</a>"
    },
    {
      keywords: ['gallery', 'photo', 'picture', 'image', 'look', 'ambiance', 'vibe', 'interior'],
      answer: "📸 Want to see what our cafe looks like? Check out our photo gallery!\n\n👉 <a href='gallery.html'>View Gallery</a>\n\nFrom our cozy library corner to monsoon jharokha views and live poetry nights! 🎭"
    },
    {
      keywords: ['veg', 'vegetarian', 'non-veg', 'nonveg', 'egg', 'chicken', 'mutton', 'fish', 'meat'],
      answer: "🥬 We serve both <strong>Vegetarian</strong> and <strong>Non-Vegetarian</strong> dishes!\n\nEvery item is clearly marked:\n• 🟢 Green dot = Veg\n• 🔴 Red dot = Non-Veg\n\nUse the <strong>Veg Only toggle</strong> on our <a href='menu.html'>Menu Page</a> to filter!"
    },
    {
      keywords: ['event', 'poetry', 'open mic', 'music', 'live', 'book club', 'workshop', 'karaoke'],
      answer: "🎤 We host regular events!\n\n• 🎭 <strong>Friday:</strong> Poetry & Shayari Baithak\n• 🎸 <strong>Saturday:</strong> Acoustic Open Mic Night\n• 📚 <strong>Sunday:</strong> Book Club & Chai Tasting\n• 🎨 <strong>Monthly:</strong> Art & Chai Workshop\n\nFollow us on <a href='https://instagram.com/chaiandchronicles' target='_blank'>Instagram</a> for updates!"
    },
    {
      keywords: ['wifi', 'wi-fi', 'internet', 'free wifi', 'password'],
      answer: "📶 Yes, we offer <strong>free high-speed Wi-Fi</strong> for all guests!\n\nAsk your server for the password. Perfect for remote work or studying! 💻"
    },
    {
      keywords: ['pet', 'dog', 'cat', 'animal', 'pet friendly'],
      answer: "🐾 Yes, we are <strong>pet-friendly</strong>! Bring your furry friend along.\n\nWe have an outdoor courtyard seating area that's perfect for pets. Water bowls available! 🐕"
    },
    {
      keywords: ['special', 'today', 'offer', 'discount', 'deal', 'combo'],
      answer: "⭐ <strong>Today's Special:</strong> Ask your server about our daily special combo!\n\nWe also have a <strong>Chai & Snack Combo</strong> starting at just ₹99.\n\nCheck the banner on our <a href='index.html'>Home Page</a> for the latest specials!"
    },
    {
      keywords: ['payment', 'upi', 'pay', 'card', 'cash', 'gpay', 'paytm', 'phonepe'],
      answer: "💳 We accept all payment methods:\n\n• Cash\n• UPI (GPay, PhonePe, Paytm)\n• Credit & Debit Cards\n• Wallets\n\nPayment is easy — just like our chai! ☕"
    },
    {
      keywords: ['bestseller', 'popular', 'recommend', 'best', 'favourite', 'favorite', 'try', 'suggest', 'must'],
      answer: "🌟 Our <strong>Bestsellers</strong>:\n\n☕ Masala Chai — ₹49\n🥟 Samosa with Chutney — ₹50\n🍛 Butter Chicken — ₹340\n🍚 Chicken Biryani — ₹310\n🍛 Dal Makhani — ₹260\n🍮 Jalebi with Rabri — ₹110\n\n👉 <a href='menu.html'>See All Items</a>"
    },
    {
      keywords: ['social', 'instagram', 'facebook', 'youtube', 'twitter', 'follow', 'insta'],
      answer: "📱 Follow us on social media!\n\n• <a href='https://instagram.com/chaiandchronicles' target='_blank'>📸 Instagram</a>\n• <a href='https://facebook.com/chaiandchronicles' target='_blank'>👍 Facebook</a>\n• <a href='https://youtube.com/@chaiandchronicles' target='_blank'>▶️ YouTube</a>\n• <a href='https://x.com/chai_chronicles' target='_blank'>🐦 X (Twitter)</a>"
    },
    {
      keywords: ['home', 'main page', 'homepage', 'start', 'beginning'],
      answer: "🏠 Head to our home page for the full experience!\n\n👉 <a href='index.html'>Go to Home</a>"
    },
    {
      keywords: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening', 'sup', 'yo'],
      answer: "Namaste! 🙏☕ Welcome to Chai & Chronicles!\n\nI can help you with:\n• Browsing the menu\n• Booking a table\n• Finding our location\n• Ordering online\n• And more!\n\nWhat would you like to know?"
    },
    {
      keywords: ['thank', 'thanks', 'dhanyavaad', 'shukriya', 'thnx'],
      answer: "You're welcome! 🙏 It was my pleasure to help.\n\nEnjoy your chai and have a wonderful day! ☕✨\n\nFeel free to ask anything else anytime!"
    },
    {
      keywords: ['bye', 'goodbye', 'see you', 'later', 'quit', 'exit'],
      answer: "Alvida! 👋 See you soon at Chai & Chronicles!\n\nRemember — <em>\"Every cup tells a story.\"</em> ☕📖\n\nCome back anytime you need help!"
    }
  ];

  const FALLBACK = "I'm not sure about that one! 🤔 Here are some things I can help with:\n\n• 📋 Menu & prices\n• 📞 Contact info\n• 🕐 Opening hours\n• 🛒 Online ordering\n• 🪑 Table reservation\n• 📸 Gallery & events\n\nOr feel free to call us at <a href='tel:+91999999999'>+91 99999 9999</a>!";

  /* --------------------------------------------------------------------------
     BUILD THE CHAT WIDGET HTML
     -------------------------------------------------------------------------- */
  function createChatWidget() {
    // Chat toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'chai-bot-toggle';
    toggleBtn.setAttribute('aria-label', 'Open chat assistant');
    toggleBtn.innerHTML = `
      <span class="chai-bot-icon">${BOT_AVATAR}</span>
      <span class="chai-bot-pulse"></span>
    `;

    // Chat panel
    const panel = document.createElement('div');
    panel.id = 'chai-bot-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Chat with Chai Bot');
    panel.innerHTML = `
      <div class="chai-bot-header">
        <div class="chai-bot-header-info">
          <span class="chai-bot-header-avatar">${BOT_AVATAR}</span>
          <div>
            <strong>${BOT_NAME}</strong>
            <span class="chai-bot-status">● Online</span>
          </div>
        </div>
        <button class="chai-bot-close" aria-label="Close chat">&times;</button>
      </div>
      <div class="chai-bot-messages" id="chai-bot-messages"></div>
      <div class="chai-bot-quick-replies" id="chai-bot-quick-replies"></div>
      <form class="chai-bot-input-area" id="chai-bot-form">
        <input type="text" id="chai-bot-input" placeholder="Type your question…" autocomplete="off" />
        <button type="submit" aria-label="Send message">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
    `;

    document.body.appendChild(toggleBtn);
    document.body.appendChild(panel);

    return { toggleBtn, panel };
  }

  /* --------------------------------------------------------------------------
     INJECT CSS STYLES
     -------------------------------------------------------------------------- */
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      /* --- Chat Toggle Button --- */
      #chai-bot-toggle {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 99999;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(135deg, #5A3A22, #7A1F2B);
        color: #fff;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(90,58,34,0.4), 0 0 0 0 rgba(244,163,0,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        animation: chai-bot-attention 3s ease-in-out infinite;
      }
      #chai-bot-toggle:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 28px rgba(90,58,34,0.5);
      }
      #chai-bot-toggle.active {
        animation: none;
        transform: rotate(90deg) scale(0.9);
        background: #7A1F2B;
      }
      .chai-bot-icon { font-size: 28px; line-height: 1; }
      .chai-bot-pulse {
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 2px solid #F4A300;
        animation: chai-pulse-ring 2s ease-out infinite;
        pointer-events: none;
      }
      #chai-bot-toggle.active .chai-bot-pulse { display: none; }

      @keyframes chai-bot-attention {
        0%, 100% { box-shadow: 0 4px 20px rgba(90,58,34,0.4), 0 0 0 0 rgba(244,163,0,0.4); }
        50% { box-shadow: 0 4px 20px rgba(90,58,34,0.4), 0 0 0 10px rgba(244,163,0,0); }
      }
      @keyframes chai-pulse-ring {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(1.6); opacity: 0; }
      }

      /* --- Chat Panel --- */
      #chai-bot-panel {
        position: fixed;
        bottom: 96px;
        right: 24px;
        z-index: 99998;
        width: 380px;
        max-width: calc(100vw - 32px);
        height: 520px;
        max-height: calc(100vh - 140px);
        background: #FBF3E4;
        border-radius: 20px;
        box-shadow: 0 12px 48px rgba(90,58,34,0.25), 0 0 0 1px rgba(90,58,34,0.1);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transform: scale(0.5) translateY(40px);
        opacity: 0;
        pointer-events: none;
        transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease;
        transform-origin: bottom right;
      }
      #chai-bot-panel.open {
        transform: scale(1) translateY(0);
        opacity: 1;
        pointer-events: auto;
      }

      /* Header */
      .chai-bot-header {
        background: linear-gradient(135deg, #5A3A22, #7A1F2B);
        color: #FBF3E4;
        padding: 14px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
      }
      .chai-bot-header-info {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .chai-bot-header-avatar {
        font-size: 26px;
        background: rgba(255,255,255,0.15);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .chai-bot-header strong { font-size: 1rem; display: block; }
      .chai-bot-status {
        font-size: 0.72rem;
        color: #80ffb0;
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .chai-bot-close {
        background: rgba(255,255,255,0.15);
        border: none;
        color: #FBF3E4;
        font-size: 22px;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s;
      }
      .chai-bot-close:hover { background: rgba(255,255,255,0.3); }

      /* Messages area */
      .chai-bot-messages {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scroll-behavior: smooth;
      }
      .chai-bot-messages::-webkit-scrollbar { width: 5px; }
      .chai-bot-messages::-webkit-scrollbar-track { background: transparent; }
      .chai-bot-messages::-webkit-scrollbar-thumb { background: rgba(90,58,34,0.2); border-radius: 10px; }

      .chai-msg {
        max-width: 85%;
        padding: 10px 14px;
        border-radius: 16px;
        font-size: 0.88rem;
        line-height: 1.55;
        animation: chai-msg-in 0.3s ease-out;
        word-wrap: break-word;
      }
      .chai-msg a {
        color: #7A1F2B;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 2px;
      }
      .chai-msg a:hover { color: #F4A300; }

      .chai-msg.bot {
        align-self: flex-start;
        background: #fff;
        color: #3a2a1a;
        border-bottom-left-radius: 4px;
        box-shadow: 0 1px 4px rgba(90,58,34,0.08);
      }
      .chai-msg.user {
        align-self: flex-end;
        background: linear-gradient(135deg, #5A3A22, #7A1F2B);
        color: #FBF3E4;
        border-bottom-right-radius: 4px;
      }
      .chai-msg.user a { color: #F4A300; }

      @keyframes chai-msg-in {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      /* Typing indicator */
      .chai-typing {
        display: flex;
        gap: 4px;
        padding: 10px 16px;
        align-self: flex-start;
        background: #fff;
        border-radius: 16px;
        border-bottom-left-radius: 4px;
      }
      .chai-typing span {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #b8a089;
        animation: chai-bounce 1.4s infinite;
      }
      .chai-typing span:nth-child(2) { animation-delay: 0.2s; }
      .chai-typing span:nth-child(3) { animation-delay: 0.4s; }
      @keyframes chai-bounce {
        0%, 60%, 100% { transform: translateY(0); }
        30% { transform: translateY(-6px); }
      }

      /* Quick Replies */
      .chai-bot-quick-replies {
        padding: 6px 16px 10px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        flex-shrink: 0;
        max-height: 80px;
        overflow-y: auto;
      }
      .chai-quick-btn {
        background: rgba(244,163,0,0.12);
        border: 1px solid rgba(244,163,0,0.35);
        color: #5A3A22;
        font-size: 0.76rem;
        font-weight: 600;
        padding: 5px 12px;
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
      }
      .chai-quick-btn:hover {
        background: #F4A300;
        color: #fff;
        border-color: #F4A300;
      }

      /* Input Area */
      .chai-bot-input-area {
        display: flex;
        align-items: center;
        padding: 10px 12px;
        border-top: 1px solid rgba(90,58,34,0.1);
        background: #fff;
        gap: 8px;
        flex-shrink: 0;
      }
      .chai-bot-input-area input {
        flex: 1;
        border: 1.5px solid rgba(90,58,34,0.15);
        border-radius: 24px;
        padding: 10px 16px;
        font-size: 0.88rem;
        font-family: inherit;
        background: #FBF3E4;
        color: #3a2a1a;
        outline: none;
        transition: border-color 0.2s;
      }
      .chai-bot-input-area input:focus { border-color: #F4A300; }
      .chai-bot-input-area input::placeholder { color: #b8a089; }
      .chai-bot-input-area button[type=submit] {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(135deg, #F4A300, #FF8C1A);
        color: #fff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .chai-bot-input-area button[type=submit]:hover {
        transform: scale(1.08);
        box-shadow: 0 2px 10px rgba(244,163,0,0.4);
      }

      /* Mobile adjustments */
      @media (max-width: 480px) {
        #chai-bot-panel {
          bottom: 0;
          right: 0;
          width: 100%;
          max-width: 100%;
          height: 85vh;
          border-radius: 20px 20px 0 0;
          transform-origin: bottom center;
        }
        #chai-bot-toggle {
          bottom: 16px;
          right: 16px;
          width: 54px;
          height: 54px;
        }
        .chai-bot-icon { font-size: 24px; }
      }

      /* Respect reduced motion */
      @media (prefers-reduced-motion: reduce) {
        #chai-bot-toggle, #chai-bot-panel, .chai-msg, .chai-bot-pulse, .chai-typing span {
          animation: none !important;
          transition: opacity 0.15s !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     CHAT LOGIC
     -------------------------------------------------------------------------- */
  function findResponse(input) {
    const lower = input.toLowerCase().replace(/[^a-z0-9\s]/g, '');
    let bestMatch = null;
    let bestScore = 0;

    for (const entry of RESPONSES) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (lower.includes(kw)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = entry;
      }
    }
    return bestScore > 0 ? bestMatch.answer : FALLBACK;
  }

  function addMessage(container, text, sender) {
    const div = document.createElement('div');
    div.className = `chai-msg ${sender}`;
    div.innerHTML = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  function showTyping(container) {
    const typing = document.createElement('div');
    typing.className = 'chai-typing';
    typing.id = 'chai-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
  }

  function removeTyping() {
    const el = document.getElementById('chai-typing');
    if (el) el.remove();
  }

  function showQuickReplies(qrContainer) {
    qrContainer.innerHTML = '';
    QUICK_REPLIES.forEach(qr => {
      const btn = document.createElement('button');
      btn.className = 'chai-quick-btn';
      btn.textContent = qr.label;
      btn.addEventListener('click', () => handleUserInput(qr.value));
      qrContainer.appendChild(btn);
    });
  }

  let messagesEl, quickRepliesEl, inputEl;

  function handleUserInput(text) {
    if (!text.trim()) return;

    // Show user message
    addMessage(messagesEl, text, 'user');

    // Clear input
    if (inputEl) inputEl.value = '';

    // Show typing indicator
    showTyping(messagesEl);

    // Simulate realistic typing delay
    const delay = 400 + Math.random() * 600;
    setTimeout(() => {
      removeTyping();
      const response = findResponse(text);
      addMessage(messagesEl, response, 'bot');
    }, delay);
  }

  /* --------------------------------------------------------------------------
     INITIALISE
     -------------------------------------------------------------------------- */
  function init() {
    injectStyles();
    const { toggleBtn, panel } = createChatWidget();

    messagesEl = document.getElementById('chai-bot-messages');
    quickRepliesEl = document.getElementById('chai-bot-quick-replies');
    inputEl = document.getElementById('chai-bot-input');
    const form = document.getElementById('chai-bot-form');
    const closeBtn = panel.querySelector('.chai-bot-close');

    let isOpen = false;
    let greeted = false;

    function toggleChat() {
      isOpen = !isOpen;
      panel.classList.toggle('open', isOpen);
      toggleBtn.classList.toggle('active', isOpen);
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close chat assistant' : 'Open chat assistant');

      if (isOpen && !greeted) {
        greeted = true;
        setTimeout(() => {
          addMessage(messagesEl, GREETING, 'bot');
          showQuickReplies(quickRepliesEl);
        }, 300);
      }

      if (isOpen) {
        setTimeout(() => inputEl.focus(), 400);
      }
    }

    toggleBtn.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) toggleChat();
    });

    // Form submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleUserInput(inputEl.value);
    });

    // Close when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (isOpen && !panel.contains(e.target) && !toggleBtn.contains(e.target)) {
        if (window.innerWidth <= 480) toggleChat();
      }
    });
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
