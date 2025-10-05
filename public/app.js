// Global variables
let currentSessionId = null;
let isLoading = false;

// DOM elements
const chatContainer = document.getElementById('chatContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const newChatBtn = document.getElementById('newChatBtn');
const clearChatBtn = document.getElementById('clearChatBtn');
const apiStatus = document.getElementById('apiStatus');
const charCount = document.getElementById('charCount');
const modelSelect = document.getElementById('modelSelect');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    checkApiStatus();
    setupEventListeners();
});

async function initializeApp() {
    // Create new session
    await createNewSession();
    
    // Configure marked options
    marked.setOptions({
        highlight: function(code, lang) {
            if (lang && hljs.getLanguage(lang)) {
                return hljs.highlight(code, { language: lang }).value;
            }
            return hljs.highlightAuto(code).value;
        },
        breaks: true,
        gfm: true
    });
}

function setupEventListeners() {
    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);
    
    // Send message on Enter (without Shift)
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Auto-resize textarea
    messageInput.addEventListener('input', () => {
        autoResizeTextarea();
        updateCharCount();
        sendBtn.disabled = messageInput.value.trim().length === 0 || isLoading;
    });
    
    // New chat button
    newChatBtn.addEventListener('click', async () => {
        await createNewSession();
        clearChatDisplay();
    });
    
    // Clear chat button
    clearChatBtn.addEventListener('click', () => {
        if (confirm('Bu sohbeti silmek istediğinizden emin misiniz?')) {
            clearSession();
        }
    });
}

function autoResizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 200) + 'px';
}

function updateCharCount() {
    charCount.textContent = messageInput.value.length;
}

async function checkApiStatus() {
    try {
        const response = await fetch('/api/health');
        const data = await response.json();
        
        const statusDot = apiStatus.querySelector('.status-dot');
        const statusText = apiStatus.querySelector('.status-text');
        
        if (data.status === 'healthy' && data.apiKeyConfigured) {
            statusDot.className = 'status-dot connected';
            statusText.textContent = 'Bağlantı başarılı';
        } else {
            statusDot.className = 'status-dot error';
            statusText.textContent = 'API anahtarı yapılandırılmamış';
        }
    } catch (error) {
        const statusDot = apiStatus.querySelector('.status-dot');
        const statusText = apiStatus.querySelector('.status-text');
        statusDot.className = 'status-dot error';
        statusText.textContent = 'Bağlantı hatası';
    }
}

async function createNewSession() {
    try {
        const response = await fetch('/api/session', {
            method: 'POST'
        });
        const data = await response.json();
        currentSessionId = data.sessionId;
    } catch (error) {
        console.error('Error creating session:', error);
        showError('Yeni sohbet oluşturulamadı');
    }
}

function clearChatDisplay() {
    chatContainer.innerHTML = `
        <div class="welcome-message">
            <h2>👋 Merhaba, Ben Claude!</h2>
            <p>Size nasıl yardımcı olabilirim?</p>
            <div class="suggestions">
                <button class="suggestion" onclick="sendSuggestion('Python ile basit bir web scraper nasıl yazarım?')">
                    💻 Python Web Scraper
                </button>
                <button class="suggestion" onclick="sendSuggestion('Bana JavaScript\'te async/await kullanımını açıkla')">
                    📚 JavaScript Async/Await
                </button>
                <button class="suggestion" onclick="sendSuggestion('React ile basit bir todo uygulaması yap')">
                    ⚛️ React Todo App
                </button>
                <button class="suggestion" onclick="sendSuggestion('SQL JOIN türlerini örneklerle açıkla')">
                    🗄️ SQL JOIN Türleri
                </button>
            </div>
        </div>
    `;
}

async function clearSession() {
    try {
        await fetch(`/api/session/${currentSessionId}`, {
            method: 'DELETE'
        });
        await createNewSession();
        clearChatDisplay();
    } catch (error) {
        console.error('Error clearing session:', error);
        showError('Sohbet temizlenemedi');
    }
}

async function sendMessage() {
    const message = messageInput.value.trim();
    
    if (!message || isLoading) return;
    
    // Clear welcome message if exists
    const welcomeMessage = chatContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }
    
    // Add user message to UI
    addMessageToUI('user', message);
    
    // Clear input
    messageInput.value = '';
    autoResizeTextarea();
    updateCharCount();
    sendBtn.disabled = true;
    
    // Show loading
    isLoading = true;
    const loadingId = showLoading();
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                sessionId: currentSessionId,
                model: modelSelect.value
            })
        });
        
        const data = await response.json();
        
        // Remove loading
        removeLoading(loadingId);
        
        if (!response.ok) {
            throw new Error(data.error || 'Bir hata oluştu');
        }
        
        // Add assistant response to UI
        addMessageToUI('assistant', data.message);
        
    } catch (error) {
        removeLoading(loadingId);
        console.error('Error:', error);
        showError(error.message || 'Mesaj gönderilemedi. Lütfen tekrar deneyin.');
    } finally {
        isLoading = false;
        sendBtn.disabled = messageInput.value.trim().length === 0;
    }
}

function addMessageToUI(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const avatar = role === 'user' ? '👤' : '🤖';
    const name = role === 'user' ? 'Siz' : 'Claude';
    
    // Parse markdown for assistant messages
    const messageContent = role === 'assistant' ? marked.parse(content) : escapeHtml(content);
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <div class="message-header">${name}</div>
            <div class="message-text">${messageContent}</div>
        </div>
    `;
    
    chatContainer.appendChild(messageDiv);
    
    // Highlight code blocks if any
    if (role === 'assistant') {
        messageDiv.querySelectorAll('pre code').forEach((block) => {
            hljs.highlightElement(block);
        });
    }
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showLoading() {
    const loadingId = 'loading-' + Date.now();
    const loadingDiv = document.createElement('div');
    loadingDiv.id = loadingId;
    loadingDiv.className = 'message assistant';
    loadingDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="message-header">Claude</div>
            <div class="loading">
                <div class="loading-dot"></div>
                <div class="loading-dot"></div>
                <div class="loading-dot"></div>
            </div>
        </div>
    `;
    
    chatContainer.appendChild(loadingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    return loadingId;
}

function removeLoading(loadingId) {
    const loadingDiv = document.getElementById(loadingId);
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'message system-error';
    errorDiv.innerHTML = `
        <div class="message-content">
            <div class="message-text" style="color: var(--error-color);">
                ⚠️ ${message}
            </div>
        </div>
    `;
    
    chatContainer.appendChild(errorDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function sendSuggestion(text) {
    messageInput.value = text;
    autoResizeTextarea();
    updateCharCount();
    sendBtn.disabled = false;
    messageInput.focus();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export for onclick handlers
window.sendSuggestion = sendSuggestion;