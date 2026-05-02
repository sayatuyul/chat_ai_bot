// ============================================
//  NeuralChat — Frontend App Logic
// ============================================

const API_BASE = window.location.origin;

let conversationHistory = [];
let isTyping = false;

const messagesEl = document.getElementById('messages');
const userInputEl = document.getElementById('userInput');
const sendBtnEl = document.getElementById('sendBtn');
const systemPromptEl = document.getElementById('systemPrompt');
const newChatBtnEl = document.getElementById('newChatBtn');
const statusPillEl = document.getElementById('statusPill');
const statusTextEl = document.getElementById('statusText');

// Auto-resize textarea
userInputEl.addEventListener('input', () => {
  userInputEl.style.height = 'auto';
  userInputEl.style.height = Math.min(userInputEl.scrollHeight, 160) + 'px';
});

// Send on Enter (Shift+Enter = new line)
userInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

sendBtnEl.addEventListener('click', sendMessage);
newChatBtnEl.addEventListener('click', clearChat);

// ============================================
//  Core: Send Message
// ============================================

async function sendMessage() {
  const text = userInputEl.value.trim();
  if (!text || isTyping) return;

  // Hide welcome screen
  const welcome = messagesEl.querySelector('.welcome-screen');
  if (welcome) welcome.remove();

  // Add user message to UI
  appendMessage('user', text);
  conversationHistory.push({ role: 'user', content: text });

  // Clear input
  userInputEl.value = '';
  userInputEl.style.height = 'auto';

  // Show typing indicator
  const typingEl = showTypingIndicator();
  setLoading(true);

  try {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: conversationHistory,
        system_prompt: systemPromptEl.value.trim() || undefined,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || `HTTP ${response.status}`);
    }

    const data = await response.json();
    typingEl.remove();

    // Add AI reply
    appendMessage('ai', data.reply);
    conversationHistory.push({ role: 'assistant', content: data.reply });
    setStatus('connected');

  } catch (error) {
    typingEl.remove();
    appendMessage('ai', `⚠️ Error: ${error.message}`);
    setStatus('error', error.message);
  } finally {
    setLoading(false);
  }
}

// ============================================
//  UI Helpers
// ============================================

function appendMessage(role, content) {
  const msg = document.createElement('div');
  msg.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'user' ? 'U' : '◈';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = content;

  msg.appendChild(avatar);
  msg.appendChild(bubble);
  messagesEl.appendChild(msg);
  scrollToBottom();
}

function showTypingIndicator() {
  const msg = document.createElement('div');
  msg.className = 'message ai';

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = '◈';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = `
    <div class="typing-indicator">
      <span></span><span></span><span></span>
    </div>
  `;

  msg.appendChild(avatar);
  msg.appendChild(bubble);
  messagesEl.appendChild(msg);
  scrollToBottom();
  return msg;
}

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function setLoading(loading) {
  isTyping = loading;
  sendBtnEl.disabled = loading;
}

function setStatus(state, msg = '') {
  statusPillEl.className = `status-pill ${state === 'error' ? 'error' : ''}`;
  statusTextEl.textContent = state === 'error' ? 'Error' : 'Connected';
}

function clearChat() {
  conversationHistory = [];
  messagesEl.innerHTML = `
    <div class="welcome-screen">
      <div class="welcome-icon">◈</div>
      <h2>Mulai percakapan</h2>
      <p>Ketik pesan di bawah untuk mulai ngobrol dengan AI</p>
    </div>
  `;
}

// ============================================
//  Health Check on Load
// ============================================

(async () => {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) throw new Error();
    setStatus('connected');
  } catch {
    setStatus('error');
    statusTextEl.textContent = 'Offline';
  }
})();
