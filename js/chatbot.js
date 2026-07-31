const chatToggle = document.querySelector('.chat-toggle');
const chatPanel = document.querySelector('.chat-panel');
const chatClose = document.querySelector('.chat-close');
const chatMessages = document.querySelector('.chat-messages');
const chatForm = document.querySelector('.chat-form');
const chatInput = document.querySelector('.chat-input');
const quickReplies = document.querySelectorAll('.quick-replies button');

function addMessage(text, type = 'bot') {
  const message = document.createElement('div');
  message.className = `message ${type}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(message) {
  const text = message.toLowerCase();

  if (/hello|hi|hey|greetings|good morning|good evening/.test(text)) {
    return 'Hello! I am INFINITE Assistant. I can help with services, customization, project timelines, and contact details.';
  }

  if (/service|services|offer|sofa|bed|wardrobe|dining|table|tv unit|office|executive|reception|kitchen|wall panel|door|storage/.test(text)) {
    return 'INFINITE offers customized sofas, luxury beds, wardrobes, dining tables, TV units, executive office furniture, reception counters, modular kitchens, wall panels, wooden doors, and storage solutions.';
  }

  if (/custom|design|consult|3d|visual|material|process|manufactur|delivery|install/.test(text)) {
    return 'Our process starts with a consultation, follows with design and 3D visualization, then material selection, manufacturing, quality control, delivery, and installation.';
  }

  if (/price|quote|cost|budget|estimate/.test(text)) {
    return 'Pricing varies by size, materials, finishes, and complexity. Please share your project type and dimensions and we will prepare a tailored quote.';
  }

  if (/contact|phone|email|address|whatsapp|visit|location|hours/.test(text)) {
    return 'You can reach INFINITE at +971 55 500 0000, hello@infinitefurniture.com, or visit our showroom at 12 Marina Avenue, Dubai, UAE.';
  }

  if (/project|portfolio|gallery|home|hotel|restaurant|commercial|office/.test(text)) {
    return 'INFINITE creates furniture for luxury homes, offices, hotels, restaurants, and commercial interiors with a refined, tailored aesthetic.';
  }

  if (/thanks|thank you|great/.test(text)) {
    return 'You are most welcome. I am here to help with your next furniture project.';
  }

  return 'I can help with our furniture services, design process, project timeline, and consultation booking. Try asking about sofas, beds, offices, kitchens, or contact details.';
}

function sendMessage(message) {
  const trimmed = message.trim();
  if (!trimmed) return;

  addMessage(trimmed, 'user');
  chatInput.value = '';

  window.setTimeout(() => {
    addMessage(getBotReply(trimmed), 'bot');
  }, 320);
}

chatToggle?.addEventListener('click', () => {
  const open = chatPanel.classList.toggle('open');
  chatToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    chatInput.focus();
  }
});

chatClose?.addEventListener('click', () => {
  chatPanel.classList.remove('open');
  chatToggle.setAttribute('aria-expanded', 'false');
});

chatForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(chatInput.value);
});

quickReplies.forEach((button) => {
  button.addEventListener('click', () => {
    sendMessage(button.dataset.quick || button.textContent);
  });
});

addMessage('Hello! I’m INFINITE Assistant. Ask me about our furniture services, design process, or consultation options.', 'bot');
