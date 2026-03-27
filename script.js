// MotoMind AI - Local Knowledge Mode
const sessionId = 'session-' + Math.random().toString(36).substr(2, 9);
let conversationHistory = [];
const agent = new MotoAgent(MOTO_KNOWLEDGE);

let isLoading = false;
 
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}
 
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}
 
function sendQuick(text) {
  document.getElementById('chat-input').value = text;
  sendMessage();
}
 
function clearChat() {
  conversationHistory = [];
  const messages = document.getElementById('messages');
  messages.innerHTML = `
    <div class="welcome" id="welcome">
      <div class="welcome-logo">🏍️</div>
      <h1>MotoMind AI</h1>
      <p>Your intelligent motorcycle companion. Ask me anything about bikes — specs, prices, reviews, maintenance, gear, or the latest moto news.</p>
    </div>`;
  
  // Clear local agent context
  agent.clearSession(sessionId);
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const btn = document.getElementById('theme-toggle');
  btn.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
}

function formatText(text) {
  // Support images ![alt](url)
  let formatted = text.replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="chat-img">');

  // Support tables
  formatted = formatted.replace(/(\n|^)\|(.+)\|(\n|$)/g, (match) => {
    const rows = match.trim().split('\n');
    let table = '<table class="moto-table">';
    rows.forEach((row, index) => {
      const cells = row.split('|').filter(c => c.trim().length > 0 || row.includes('---'));
      if (row.includes('---')) return;
      table += '<tr>';
      cells.forEach(cell => {
        const tag = index === 0 ? 'th' : 'td';
        table += `<${tag}>${cell.trim()}</${tag}>`;
      });
      table += '</tr>';
    });
    table += '</table>';
    return table;
  });

  return formatted
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/^### (.*)/gm, '<h3>$1</h3>')
    .replace(/^## (.*)/gm, '<h3>$1</h3>')
    .replace(/^# (.*)/gm, '<h3>$1</h3>')
    .replace(/^[-•] (.*)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || isLoading) return;

  const welcome = document.getElementById('welcome');
  if (welcome) welcome.remove();

  input.value = '';
  input.style.height = 'auto';
  isLoading = true;
  document.getElementById('send-btn').disabled = true;

  appendMessage('user', text);
  conversationHistory.push({ role: 'user', content: text });

  const typingId = showTyping();

  try {
    // Artificial delay for realism
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = agent.process(text, sessionId);
    
    removeTyping(typingId);
    let botText = data.reply || "I couldn't find information on that.";
    
    // Add image if present
    if (data.image) {
      botText += `\n\n![Bike Image](${data.image})`;
    }

    conversationHistory.push({ role: 'assistant', content: botText });
    appendMessage('bot', botText);

  } catch (err) {
    removeTyping(typingId);
    appendMessage('bot', `⚠️ **Error**: ${err.message}`);
    conversationHistory.pop();
  }


  isLoading = false;
  document.getElementById('send-btn').disabled = false;
  input.focus();
}

function appendMessage(role, text) {
  const messages = document.getElementById('messages');
 
  const div = document.createElement('div');
  div.className = `message ${role}`;
 
  const avatar = document.createElement('div');
  avatar.className = `avatar ${role === 'bot' ? 'bot-avatar' : 'user-avatar'}`;
  avatar.textContent = role === 'bot' ? '🏍️' : '👤';
 
  const content = document.createElement('div');
 
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = formatText(text);
 
  content.appendChild(bubble);
 
  if (role === 'bot') {
    const meta = document.createElement('div');
    meta.className = 'bubble-meta';
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    meta.innerHTML = `<span>${time}</span><span class="source-badge">🧠 AI KNOWLEDGE</span>`;
    content.appendChild(meta);
  }
 
  div.appendChild(avatar);
  div.appendChild(content);
  messages.appendChild(div);
  
  // Smooth scroll to bottom
  messages.scrollTo({
    top: messages.scrollHeight,
    behavior: 'smooth'
  });
}
 
function showTyping() {
  const messages = document.getElementById('messages');
  const id = 'typing-' + Date.now();
 
  const div = document.createElement('div');
  div.className = 'message bot';
  div.id = id;
 
  const avatar = document.createElement('div');
  avatar.className = 'avatar bot-avatar';
  avatar.textContent = '🏍️';
 
  const indicator = document.createElement('div');
  indicator.className = 'typing-indicator';
  indicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
 
  div.appendChild(avatar);
  div.appendChild(indicator);
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
 
  return id;
}
 
function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// Live Ticker Logic
const TICKER_ITEMS = [
  "🚩 Marc Marquez tops Qatar testing with 1:52.332 lap record...",
  "⛽ Fuel Price Update: Petrol at ₹102.63 in Chennai today...",
  "🏍️ New Launch: Royal Enfield Classic 650 spotted testing in UK...",
  "🛡️ Safety Alert: New helmet regulations coming to India from July 2025...",
  "🔋 Battery Tech: New solid-state batteries for EV bikes claim 500km range...",
  "🏆 MotoGP: Bagnaia wins opening sprint in style...",
  "🔧 Maintenance Tip: Check your chain slack every Sunday for a smoother ride...",
];

function startTicker() {
  const ticker = document.getElementById('ticker-content');
  if (!ticker) return;
  let index = 0;
  
  function updateTicker() {
    ticker.textContent = TICKER_ITEMS[index];
    index = (index + 1) % TICKER_ITEMS.length;
  }
  
  updateTicker();
  setInterval(updateTicker, 10000);
}

document.addEventListener('DOMContentLoaded', startTicker);
