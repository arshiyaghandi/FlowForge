import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, Send, Bot, User, Code, FileText, GitCommit, CheckCircle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import './AIAssistant.css';

export default function AIAssistant() {
  const { aiMessages, addAiMessage, aiLoading, setAiLoading } = useAppStore();
  const [inputMsg, setInputMsg] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    // Add User Message
    addAiMessage({ role: 'user', content: inputMsg });
    const userText = inputMsg;
    setInputMsg('');
    setAiLoading(true);

    // Simulate AI response
    setTimeout(() => {
      let aiReply = "Here is the architectural analysis for your request:\n\n```java\n@Bean\npublic SecurityFilterChain filterChain(HttpSecurity http) {\n    return http.csrf(AbstractHttpConfigurer::disable)\n        .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())\n        .build();\n}\n```\n\n- Token validation passes via JWT header\n- Stateless session creation enabled.";
      
      if (userText.toLowerCase().includes('commit')) {
        aiReply = "Here is a recommended commit message for your recent changes:\n\n`feat(auth): add JWT filter & refresh token validation filter`";
      } else if (userText.toLowerCase().includes('review')) {
        aiReply = "### Code Review Summary\n\n1. **Security**: Ensure JWT secret is at least 256 bits.\n2. **Performance**: DB query in `OrderService` lacks index on `user_id`.\n3. **Maintainability**: Extract payment validation logic to a dedicated helper class.";
      }

      addAiMessage({ role: 'assistant', content: aiReply });
      setAiLoading(false);
    }, 1000);
  };

  const handleSuggestionClick = (prompt) => {
    setInputMsg(prompt);
  };

  return (
    <div className="ai-page animate-fade-in flex flex-col gap-4">
      <div className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <Sparkles size={20} className="text-accent" /> FlowForge AI Copilot
          </h2>
          <p className="page-subtitle">Built-in developer AI for code reviews, documentation generation, and sprint summaries</p>
        </div>
      </div>

      <div className="ai-chat-container card p-0 flex flex-col min-h-[600px] overflow-hidden">
        {/* Suggestion Chips */}
        <div className="suggestions-bar p-3 bg-secondary border-b border-subtle flex gap-2 overflow-x-auto">
          {[
            { label: 'Generate Commit Msg', icon: GitCommit, prompt: 'Generate a clean commit message for my staged changes' },
            { label: 'Review Recent PR', icon: Code, prompt: 'Review PR #142 for potential security vulnerabilities and performance bottlenecks' },
            { label: 'Generate Docs', icon: FileText, prompt: 'Generate Markdown documentation for the CoreBank API Auth module' },
            { label: 'Find Technical Debt', icon: Sparkles, prompt: 'Analyze codebase for technical debt and refactoring opportunities' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.label}
                className="chip-btn btn btn-outline btn-sm text-xs flex items-center gap-1.5 whitespace-nowrap"
                onClick={() => handleSuggestionClick(s.prompt)}
              >
                <Icon size={12} className="text-accent" />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Messages List */}
        <div className="chat-messages-body flex-1 p-6 overflow-y-auto flex flex-col gap-4 bg-secondary">
          {aiMessages.map((m, idx) => (
            <div key={idx} className={`message-row flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
              {m.role === 'assistant' && (
                <div className="bot-avatar avatar avatar-sm bg-accent-primary-subtle text-accent">
                  <Bot size={16} />
                </div>
              )}

              <div className={`message-bubble p-4 rounded-xl max-w-[80%] text-sm ${m.role === 'user' ? 'bg-accent-primary text-white' : 'bg-elevated border border-subtle'}`}>
                {m.role === 'assistant' ? (
                  <div className="markdown-content">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  <div>{m.content}</div>
                )}
              </div>

              {m.role === 'user' && (
                <div className="user-avatar avatar avatar-sm bg-accent-secondary-subtle text-teal">
                  <User size={16} />
                </div>
              )}
            </div>
          ))}

          {aiLoading && (
            <div className="message-row flex gap-3 items-center text-xs text-secondary animate-pulse">
              <Bot size={16} className="text-accent" />
              <span>FlowForge AI is thinking...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="chat-input-bar p-4 bg-secondary border-t border-subtle flex gap-2">
          <input
            type="text"
            className="input text-sm flex-1"
            placeholder="Ask FlowForge AI anything about your code, tasks, or repo..."
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm flex items-center gap-1" disabled={aiLoading}>
            <Send size={14} /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
