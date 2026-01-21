import React, { useState, useEffect, useRef } from 'react';

// ============================================================
// INTEGRATED CUSTOM CODE (HTML, CSS, AND JS)
// ============================================================
const YOUR_CUSTOM_CODE = `
  <style>
    /* 1. YOUR CSS */
    .custom-chat-wrapper {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #111;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }

    #chatBox {
      flex: 1;
      padding: 15px;
      overflow-y: auto;
      background: #0b0b0b;
    }

    .chat-message {
      display: flex;
      margin-bottom: 12px;
      align-items: flex-end;
    }

    .user { justify-content: flex-end; }
    .bot { justify-content: flex-start; }

    .message-avatar {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: #333;
    }

    .message-text {
      max-width: 65%;
      padding: 10px 14px;
      border-radius: 14px;
      font-size: 13px;
      line-height: 1.5;
    }

    .user .message-text {
      background: #ff1a1a;
      color: white;
      margin-right: 8px;
      border-bottom-right-radius: 2px;
    }

    .bot .message-text {
      background: #222;
      color: #eee;
      margin-left: 8px;
      border-bottom-left-radius: 2px;
    }

    .chat-input-area {
      display: flex;
      border-top: 1px solid #333;
      padding: 12px;
      background: #111;
    }

    .chat-input-area input {
      flex: 1;
      background: #000;
      border: 1px solid #333;
      padding: 12px;
      color: white;
      border-radius: 10px;
      outline: none;
    }

    .chat-input-area button {
      background: #ff1a1a;
      border: none;
      color: white;
      padding: 0 16px;
      cursor: pointer;
      margin-left: 10px;
      border-radius: 10px;
      font-weight: bold;
    }

    /* Typing Indicator Animation */
    .typing-indicator {
      display: flex;
      gap: 5px;
      padding: 12px;
      background: #222;
      border-radius: 12px;
      margin-left: 8px;
    }

    .typing-indicator span {
      width: 6px;
      height: 6px;
      background: #ff1a1a;
      border-radius: 50%;
      animation: blink 1.4s infinite;
    }
    .typing-indicator span:nth-child(2) { animation-delay: .2s; }
    .typing-indicator span:nth-child(3) { animation-delay: .4s; }

    @keyframes blink {
      0% { opacity: .2; }
      20% { opacity: 1; }
      100% { opacity: .2; }
    }
  </style>

  <div class="custom-chat-wrapper">
    <div id="chatBox"></div>
    
    <div class="chat-input-area">
      <input type="text" id="userInput" placeholder="Transmission to Pit Crew...">
      <button id="sendBtn">SEND</button>
    </div>
  </div>

  <script>
    (function() {
      const chatBox = document.getElementById("chatBox");
      const userInput = document.getElementById("userInput");
      const sendBtn = document.getElementById("sendBtn");
      
      let typingDiv = null;

      // Placeholder Avatars - Replace with your bot.png / customer.png
      const botImg = "https://cdn-icons-png.flaticon.com/512/1170/1170459.png";
      const userImg = "https://www.flaticon.com/free-icon/office-man_15735364";

      function appendMessage(text, sender) {
        const div = document.createElement("div");
        div.className = "chat-message " + sender;

        const avatar = document.createElement("img");
        avatar.className = "message-avatar";
        avatar.src = sender === "bot" ? botImg : userImg;

        const msg = document.createElement("div");
        msg.className = "message-text";
        msg.textContent = text;

        if (sender === "bot") {
          div.appendChild(avatar);
          div.appendChild(msg);
        } else {
          div.appendChild(msg);
          div.appendChild(avatar);
        }

        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      function showTyping() {
        if (typingDiv) return;
        typingDiv = document.createElement("div");
        typingDiv.className = "chat-message bot";
        typingDiv.innerHTML = \`
          <img src="\${botImg}" class="message-avatar">
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        \`;
        chatBox.appendChild(typingDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      function hideTyping() {
        if (typingDiv) {
          typingDiv.remove();
          typingDiv = null;
        }
      }

      async function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        appendMessage(text, "user");
        userInput.value = "";
        showTyping();

        try {
          const res = await fetch("http://127.0.0.1:8000/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: text })
          });

          if (!res.ok) throw new Error("Server error");
          const data = await res.json();
          
          hideTyping();
          appendMessage(data.answer, "bot");
        } catch (error) {
          hideTyping();
          appendMessage("Pit crew radio failed 🚧 Check backend connection.", "bot");
        }
      }

      sendBtn.addEventListener("click", sendMessage);
      userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
      });

      // Initial System Message
      appendMessage("Link established. Systems green. Awaiting telemetry queries.", "bot");
    })();
  </script>
`;

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && chatContainerRef.current) {
      chatContainerRef.current.innerHTML = '';
      const range = document.createRange();
      range.selectNode(chatContainerRef.current);
      const documentFragment = range.createContextualFragment(YOUR_CUSTOM_CODE);
      chatContainerRef.current.appendChild(documentFragment);
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[350px] md:w-[420px] h-[600px] bg-[#111] border border-zinc-800 rounded-xl shadow-[0_0_30px_rgba(255,0,0,0.35)] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#b30000] to-[#ff1a1a] p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-white font-bold tracking-widest uppercase text-sm">Pit Wall Support</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          <div ref={chatContainerRef} className="flex-1 overflow-hidden" />
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 active:scale-90 border-2 ${
          isOpen ? 'bg-zinc-900 border-zinc-800' : 'bg-[#ff1a1a] border-[#ff4d4d] hover:scale-110'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </div>
  );
};

export default ChatBot;