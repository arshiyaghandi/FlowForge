import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import './FloatingCopilot.css';

export default function FloatingCopilot() {
  const { copilotOpen, toggleCopilot, closeCopilot, aiMessages, addAiMessage, aiLoading, setAiLoading, userProfile } = useAppStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (copilotOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, copilotOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || aiLoading) return;

    const userMsg = input.trim();
    addAiMessage({ role: 'user', content: userMsg });
    setInput('');
    setAiLoading(true);

    // Simulate AI response
    setTimeout(() => {
      let response = "I'm a local AI simulation. If this were wired to an LLM API, I'd give you a real answer!";
      if (userMsg.toLowerCase().includes('hello')) {
        response = `Hello ${userProfile.name}! How can I assist you with your code today?`;
      } else if (userMsg.toLowerCase().includes('error')) {
        response = "Could you paste the error stack trace here? I'll analyze it and suggest a fix.";
      }
      
      addAiMessage({ role: 'assistant', content: response });
      setAiLoading(false);
    }, 1500);
  };

  return (
    <div className="copilot-container">
      {/* Drawer */}
      <div className={`copilot-drawer ${copilotOpen ? 'open' : ''}`}>
        <div className="copilot-header">
          <div className="copilot-title">
            <Sparkles size={16} className="text-accent" /> FlowForge Copilot
          </div>
          <button className="copilot-close-btn" onClick={closeCopilot}>
            <X size={18} />
          </button>
        </div>

        <div className="copilot-body">
          {aiMessages.map((msg) => (
            <div key={msg.id} className={`copilot-message ${msg.role}`}>
              <div className={`copilot-avatar ${msg.role}`}>
                {msg.role === 'assistant' ? <Bot size={16} /> : userProfile?.initials || 'U'}
              </div>
              <div className="copilot-bubble">
                {msg.content}
              </div>
            </div>
          ))}
          {aiLoading && (
            <div className="copilot-message assistant">
              <div className="copilot-avatar assistant">
                <Bot size={16} />
              </div>
              <div className="copilot-bubble">
                <span className="animate-pulse">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="copilot-input-area">
          <div className="copilot-input-box">
            <input
              type="text"
              className="copilot-input"
              placeholder="Ask Copilot anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={aiLoading}
            />
            <button type="submit" className="copilot-send-btn" disabled={!input.trim() || aiLoading}>
              <Send size={14} />
            </button>
          </div>
        </form>
      </div>

      {/* FAB */}
      <div className={`copilot-fab ${copilotOpen ? 'open' : ''}`} onClick={toggleCopilot}>
        {copilotOpen ? <X size={24} /> : <Bot size={24} />}
      </div>
    </div>
  );
}
