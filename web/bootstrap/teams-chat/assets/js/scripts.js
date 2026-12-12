const FTL_AVATARS = {
    elon: 'assets/images/avatar-elon.jpg',
    tim: 'assets/images/avatar-tim.jpg',
    satya: 'assets/images/avatar-satya.jpg',
    sundar: 'assets/images/avatar-sundar.jpg',
    jensen: 'assets/images/avatar-jensen.jpg',
    andy: 'assets/images/avatar-andy.jpg',
    mark: 'assets/images/avatar-mark.jpg',
    jamie: 'assets/images/avatar-jamie.jpg',
    warren: 'assets/images/avatar-warren.jpg',
    reed: 'assets/images/avatar-reed.jpg',
    mary: 'assets/images/avatar-mary.jpg',
    bernard: 'assets/images/avatar-bernard.jpg',
    susan: 'assets/images/avatar-susan.jpg',
    team: 'assets/images/avatar-team.jpg',
};

function ftlAvatar(chatId) {
    return FTL_AVATARS[chatId] || FTL_AVATARS.elon;
}

function ftlSampleThread(name, chatId, snippet) {
    const avatar = ftlAvatar(chatId);
    return {
        name,
        avatar,
        status: 'Active recently',
        messages: [
            {
                type: 'received',
                text: snippet,
                time: '1:05 PM',
                sender: name,
                avatar,
            },
            {
                type: 'sent',
                text: 'Thanks — noted for the demo thread.',
                time: '1:06 PM',
                sender: 'You',
            },
        ],
    };
}

class FTLChatApp {
    constructor() {
        this.currentChat = 'elon';
        this.isTyping = false;
        this.typingTimer = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeChatData();
        this.showTypingIndicator();
    }

    bindEvents() {
        this.bindNavigationEvents();
        this.bindMemberSelectionEvents();
        this.bindMessageInputEvents();
        this.bindChatActionsEvents();
    }

    bindNavigationEvents() {
        const navLinks = document.querySelectorAll('.ftl-nav-link[data-section]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(link);
            });
        });
    }

    handleNavigation(clickedLink) {
        document.querySelectorAll('.ftl-nav-link[data-section]').forEach(link => {
            link.classList.remove('active');
        });
        clickedLink.classList.add('active');
        this.note(clickedLink.title + ' stays on this page. Only the message list switches.');
    }

    bindMemberSelectionEvents() {
        const memberItems = document.querySelectorAll('.ftl-member-item[data-chat]');
        memberItems.forEach(item => {
            item.addEventListener('click', () => {
                this.selectChat(item.dataset.chat, item);
            });
        });
    }

    selectChat(chatId, memberElement) {
        document.querySelectorAll('.ftl-member-item').forEach(item => {
            item.classList.remove('active');
        });
        memberElement.classList.add('active');
        const unreadBadge = memberElement.querySelector('.ftl-unread-badge');
        if (unreadBadge) unreadBadge.remove();
        this.currentChat = chatId;
        this.loadChatData(chatId);
    }

    loadChatData(chatId) {
        const chatData = this.getChatData(chatId);
        if (chatData) {
            this.updateChatHeader(chatData);
            this.loadMessages(chatData.messages);
        }
    }

    updateChatHeader(chatData) {
        const chatAvatar = document.querySelector('.ftl-chat-header .ftl-avatar');
        const chatUserName = document.querySelector('.ftl-chat-user-name');
        const chatUserStatus = document.querySelector('.ftl-chat-user-status');
        
        if (chatAvatar) chatAvatar.src = chatData.avatar;
        if (chatUserName) chatUserName.textContent = chatData.name;
        if (chatUserStatus) chatUserStatus.textContent = chatData.status;
    }

    loadMessages(messages) {
        const messagesContainer = document.querySelector('.ftl-chat-messages');
        const typingIndicator = messagesContainer.querySelector('.ftl-typing-indicator');
        messagesContainer.replaceChildren();
        messages.forEach(message => {
            messagesContainer.appendChild(this.createMessageElement(message));
        });
        if (typingIndicator) messagesContainer.appendChild(typingIndicator);
        this.scrollToBottom();
    }

    createMessageElement(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'ftl-message ftl-message-' + message.type;

        if (message.type === 'received') {
            const avatarWrap = document.createElement('div');
            avatarWrap.className = 'ftl-message-avatar';
            const img = document.createElement('img');
            img.className = 'ftl-avatar';
            img.alt = '';
            img.src = message.avatar || '';
            avatarWrap.appendChild(img);
            messageDiv.appendChild(avatarWrap);
        }

        const content = document.createElement('div');
        content.className = 'ftl-message-content';
        const bubble = document.createElement('div');
        bubble.className = 'ftl-message-bubble';
        bubble.textContent = message.text;
        const time = document.createElement('div');
        time.className = 'ftl-message-time';
        time.textContent = message.time;
        content.append(bubble, time);
        messageDiv.appendChild(content);
        return messageDiv;
    }

    note(text) {
        const el = document.getElementById('ftlNote');
        if (el) el.textContent = text;
    }

    bindMessageInputEvents() {
        const messageInput = document.querySelector('.ftl-message-input');
        const sendButton = document.querySelector('.ftl-btn-primary');
        
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
            
            messageInput.addEventListener('input', () => {
                this.handleTyping();
            });
        }
        
        if (sendButton) {
            sendButton.addEventListener('click', () => {
                this.sendMessage();
            });
        }
    }

    sendMessage() {
        const messageInput = document.querySelector('.ftl-message-input');
        const messageText = messageInput.value.trim();
        
        if (messageText === '') return;

        this.addMessage({
            type: 'sent',
            text: messageText,
            time: this.getCurrentTime(),
            sender: 'You'
        });
        messageInput.value = '';
        this.note('Saved in this tab. Nothing was sent to a server.');
        setTimeout(() => {
            this.simulateResponse();
        }, 900);
    }

    addMessage(message) {
        const messagesContainer = document.querySelector('.ftl-chat-messages');
        const typingIndicator = messagesContainer.querySelector('.ftl-typing-indicator');
        
        const messageElement = this.createMessageElement(message);
        
        if (typingIndicator) {
            messagesContainer.insertBefore(messageElement, typingIndicator);
        } else {
            messagesContainer.appendChild(messageElement);
        }
        
        this.scrollToBottom();
    }

    simulateResponse() {
        const responses = [
            'Got it. I’ll check when I’m back at the desk.',
            'Noted. I’ll reply after the delivery.',
            'Can you put that on the whiteboard?',
            'I’m on the floor. Give me ten minutes.',
            'Thanks. I’ll close that out today.'
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const currentChatData = this.getChatData(this.currentChat);
        
        const message = {
            type: 'received',
            text: randomResponse,
            time: this.getCurrentTime(),
            sender: currentChatData.name,
            avatar: currentChatData.avatar
        };
        
        this.addMessage(message);
    }

    handleTyping() {
        if (this.typingTimer) clearTimeout(this.typingTimer);
        this.typingTimer = setTimeout(() => {}, 2000);
    }

    showTypingIndicator() {
        setTimeout(() => {
            const typingIndicator = document.querySelector('.ftl-typing-indicator');
            if (typingIndicator) typingIndicator.hidden = true;
        }, 2400);
    }

    bindChatActionsEvents() {
        const voiceButton = document.querySelector('[title="Voice call"]');
        const videoButton = document.querySelector('[title="Video call"]');
        const moreButton = document.querySelector('[title="More options"]');
        const attachButton = document.querySelector('[title="Attach file"]');
        const emojiButton = document.querySelector('[title="Emoji"]');
        
        if (voiceButton) {
            voiceButton.addEventListener('click', () => {
                this.handleVoiceCall();
            });
        }
        
        if (videoButton) {
            videoButton.addEventListener('click', () => {
                this.handleVideoCall();
            });
        }
        
        if (moreButton) {
            moreButton.addEventListener('click', () => {
                this.showMoreOptions();
            });
        }
        
        if (attachButton) {
            attachButton.addEventListener('click', () => {
                this.handleFileAttach();
            });
        }
        
        if (emojiButton) {
            emojiButton.addEventListener('click', () => {
                this.showEmojiPicker();
            });
        }
    }

    handleVoiceCall() {
        this.note('Calls are not wired on this page.');
    }

    handleVideoCall() {
        this.note('Video is not wired on this page.');
    }

    showMoreOptions() {
        this.note('This menu is only the three icons you already see.');
    }

    handleFileAttach() {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.hidden = true;
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) this.note(file.name + ' was not uploaded. This page does not send files.');
        });
        document.body.appendChild(fileInput);
        fileInput.click();
        fileInput.remove();
    }

    showEmojiPicker() {
        const emojis = ['😀', '👍', '👋'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        
        const messageInput = document.querySelector('.ftl-message-input');
        if (messageInput) {
            messageInput.value += randomEmoji;
            messageInput.focus();
        }
    }

    scrollToBottom() {
        const messagesContainer = document.querySelector('.ftl-chat-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    getCurrentTime() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
        return `${displayHours}:${displayMinutes} ${ampm}`;
    }

    initializeChatData() {
        const elonAvatar = ftlAvatar('elon');
        this.chatData = {
            elon: {
                name: 'Maya Poluru',
                avatar: elonAvatar,
                status: 'Active now',
                messages: [
                    { type: 'received', text: 'Dock door on bay 3 will not latch. I reset the sensor twice.', time: '2:30 PM', sender: 'Maya Poluru', avatar: elonAvatar },
                    { type: 'sent', text: 'I’ll walk over after this call. Leave it in manual until then.', time: '2:32 PM', sender: 'You' },
                    { type: 'received', text: 'The afternoon delivery is waiting outside. Driver says he has ten minutes.', time: '2:35 PM', sender: 'Maya Poluru', avatar: elonAvatar },
                    { type: 'sent', text: 'Tell him bay 2 is open. I’ll sign the slip when I get there.', time: '2:36 PM', sender: 'You' },
                    { type: 'received', text: 'Copy. I’ll stay by the door.', time: '2:37 PM', sender: 'Maya Poluru', avatar: elonAvatar },
                ],
            },
            tim: ftlSampleThread('Kavya Rao', 'tim', 'Vendor call moved to 2:30.'),
            satya: ftlSampleThread('Arjun Shah', 'satya', 'Invoice 441 is still open.'),
            sundar: ftlSampleThread('Anika Bose', 'sundar', 'Keys are in the lockbox.'),
            jensen: ftlSampleThread('Nia Shah', 'jensen', 'Can you cover the front desk?'),
            andy: ftlSampleThread('Leo Park', 'andy', 'Trailer is at the gate.'),
            mark: ftlSampleThread('Priya Menon', 'mark', 'Sent the floor plan.'),
            jamie: ftlSampleThread('Dev Iyer', 'jamie', 'Payroll file is in the folder.'),
            warren: ftlSampleThread('Rina Cole', 'warren', 'Coffee order is on the counter.'),
            reed: ftlSampleThread('Omar Aziz', 'reed', 'I’ll be late from the site.'),
            mary: ftlSampleThread('Helena Cho', 'mary', 'Shift swap is confirmed.'),
            bernard: ftlSampleThread('Sam Ortiz', 'bernard', 'Photos from the walkthrough.'),
            susan: ftlSampleThread('Jules Nguyen', 'susan', 'Leave the lights on in bay 1.'),
            team: {
                name: 'Facilities desk',
                avatar: ftlAvatar('team'),
                status: '4 people in the room',
                messages: [
                    { type: 'received', text: 'Who has the spare gate fob?', time: '3 days ago', sender: 'Arjun Shah', avatar: ftlAvatar('satya') },
                    { type: 'received', text: 'It is on the hook by the time clock.', time: '3 days ago', sender: 'Maya Poluru', avatar: elonAvatar },
                ],
            },
        };
    }

    getChatData(chatId) {
        return this.chatData[chatId] || null;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new FTLChatApp();
});

function toggleMobileMenu() {
    const membersSidebar = document.querySelector('.ftl-sidebar-members');
    if (membersSidebar) {
        membersSidebar.classList.toggle('show');
    }
}

if (window.innerWidth <= 768) {
    const chatHeader = document.querySelector('.ftl-chat-header');
    if (chatHeader) {
        const menuButton = document.createElement('button');
        menuButton.className = 'ftl-btn d-md-none';
        menuButton.innerHTML = '<i class="bi bi-list"></i>';
        menuButton.addEventListener('click', toggleMobileMenu);
        
        const chatActions = chatHeader.querySelector('.ftl-chat-actions');
        if (chatActions) {
            chatActions.insertBefore(menuButton, chatActions.firstChild);
        }
    }
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const membersSidebar = document.querySelector('.ftl-sidebar-members');
        if (membersSidebar) {
            membersSidebar.classList.remove('show');
        }
    }
});