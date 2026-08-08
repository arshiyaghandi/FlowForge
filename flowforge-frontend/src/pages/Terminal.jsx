import React, { useState, useRef, useEffect } from 'react';
import { TerminalSquare, Plus, X, Play } from 'lucide-react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import './Terminal.css';

export default function Terminal() {
  const [tabs, setTabs] = useState([
    { id: 1, title: 'Local Terminal' },
  ]);
  const [activeTabId, setActiveTabId] = useState(1);
  const terminalRef = useRef(null);
  const xtermRef = useRef(null);
  const wsRef = useRef(null);

  useEffect(() => {
    // Initialize XTerm
    const term = new XTerm({
      cursorBlink: true,
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      fontSize: 13,
      theme: {
        background: '#040406',
        foreground: '#f8fafc',
        cursor: '#8b5cf6'
      }
    });
    
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    
    if (terminalRef.current) {
      term.open(terminalRef.current);
      fitAddon.fit();
    }
    
    xtermRef.current = term;

    // Connect to WebSocket Server
    const ws = new WebSocket('ws://localhost:8081');
    wsRef.current = ws;

    ws.onopen = () => {
      term.writeln('\x1b[32mConnected to local terminal relay server...\x1b[0m');
      term.writeln('Press Enter to start.');
    };

    ws.onmessage = (event) => {
      term.write(event.data);
    };

    ws.onclose = () => {
      term.writeln('\r\n\x1b[31mDisconnected from terminal relay server.\x1b[0m');
      term.writeln('Make sure terminal-server.js is running (node terminal-server.js).');
    };

    term.onData(data => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(data);
      }
    });

    const handleResize = () => fitAddon.fit();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ws.close();
      term.dispose();
    };
  }, []);

  return (
    <div className="terminal-page animate-fade-in flex flex-col gap-4 h-full">
      <div className="page-header flex justify-between items-center flex-shrink-0">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <TerminalSquare size={20} className="text-accent" /> Integrated Developer Terminal
          </h2>
          <p className="page-subtitle">Full local system terminal emulator with multi-tab support</p>
        </div>
      </div>

      <div className="terminal-container card p-0 overflow-hidden flex flex-col min-h-[600px] flex-1 border border-subtle">
        {/* Terminal Tabs */}
        <div className="terminal-tabs-bar bg-secondary border-b border-subtle flex items-center px-2 pt-2 gap-1 flex-shrink-0">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`terminal-tab-item flex items-center gap-2 px-3 py-1.5 rounded-t-md text-xs cursor-pointer border-t border-x border-subtle ${activeTabId === tab.id ? 'active bg-primary text-primary fw-600' : 'text-secondary'}`}
              onClick={() => setActiveTabId(tab.id)}
            >
              <TerminalSquare size={12} />
              <span>{tab.title}</span>
            </div>
          ))}
        </div>

        {/* Console Body */}
        <div className="terminal-body flex-1 bg-primary p-4 overflow-hidden" ref={terminalRef}>
          {/* xterm.js will mount here */}
        </div>
      </div>
    </div>
  );
}
