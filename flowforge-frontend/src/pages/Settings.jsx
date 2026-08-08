import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Key, Palette, Bell, Command, Check, Github } from 'lucide-react';
import './Settings.css';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('account');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="settings-page animate-fade-in flex flex-col gap-6">
      <div className="page-header flex justify-between items-center">
        <div>
          <h2 className="page-title flex items-center gap-2">
            <SettingsIcon size={20} className="text-accent" /> App & Account Settings
          </h2>
          <p className="page-subtitle">Configure Developer OS preferences, GitHub OAuth keys, and UI customization</p>
        </div>
      </div>

      <div className="settings-container grid grid-cols-12 gap-6">
        {/* Settings Navigation */}
        <div className="col-span-3 card p-3 flex flex-col gap-1">
          {[
            { id: 'account', label: 'Account Profile', icon: User },
            { id: 'integrations', label: 'Integrations', icon: Key },
            { id: 'appearance', label: 'Appearance & UI', icon: Palette },
            { id: 'notifications', label: 'Alert Preferences', icon: Bell },
            { id: 'shortcuts', label: 'Shortcuts', icon: Command },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`tab-item p-2.5 rounded-md flex items-center gap-2.5 text-xs font-medium border-none bg-transparent cursor-pointer transition-all ${activeTab === tab.id ? 'active bg-accent-primary-subtle text-accent fw-600' : 'text-secondary hover:text-primary hover:bg-card-hover'}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Settings Content Panel */}
        <div className="col-span-9 card p-6">
          {activeTab === 'account' && (
            <form onSubmit={handleSave} className="flex flex-col gap-4 max-w-lg">
              <h3 className="text-md fw-600 mb-2">Account Information</h3>
              <div>
                <label className="text-xs text-secondary mb-1 block">Full Name</label>
                <input type="text" className="input" defaultValue="Arshiya Golestani" />
              </div>
              <div>
                <label className="text-xs text-secondary mb-1 block">Username</label>
                <input type="text" className="input" defaultValue="arshiya.dev" />
              </div>
              <div>
                <label className="text-xs text-secondary mb-1 block">Email Address</label>
                <input type="email" className="input" defaultValue="arshiya@flowforge.io" />
              </div>
              <div>
                <label className="text-xs text-secondary mb-1 block">Role / Bio</label>
                <input type="text" className="input" defaultValue="Senior Full-Stack Engineer" />
              </div>

              <div className="pt-2">
                <button type="submit" className="btn btn-primary btn-sm flex items-center gap-1">
                  {saved ? <Check size={14} /> : null} {saved ? 'Saved!' : 'Save Changes'}
                </button>
              </div>
            </form>
          )}

          {activeTab === 'integrations' && (
            <div className="flex flex-col gap-4 max-w-lg">
              <h3 className="text-md fw-600 mb-2">Connected OAuth Services</h3>
              <div className="integration-item p-4 bg-input rounded-lg border border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Github size={20} className="text-primary" />
                  <div>
                    <div className="fw-600 text-xs">GitHub Sync</div>
                    <div className="text-xxs text-secondary">Connected as @arshiya-dev</div>
                  </div>
                </div>
                <span className="badge badge-success text-xxs">Connected</span>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="flex flex-col gap-4 max-w-lg">
              <h3 className="text-md fw-600 mb-2">Theme & Display</h3>
              <div className="flex items-center justify-between p-3 bg-input rounded-lg border border-subtle">
                <div>
                  <div className="fw-600 text-xs">Glassmorphic Blur Effects</div>
                  <div className="text-xxs text-secondary">Enable frosted glass background filters on cards</div>
                </div>
                <input type="checkbox" defaultChecked className="task-checkbox" />
              </div>
            </div>
          )}

          {activeTab === 'shortcuts' && (
            <div className="flex flex-col gap-3 max-w-lg">
              <h3 className="text-md fw-600 mb-2">Keyboard Shortcuts</h3>
              <div className="flex justify-between items-center text-xs p-2 border-b border-subtle">
                <span className="text-secondary">Open Command Palette</span>
                <kbd className="search-kbd">⌘K / Ctrl+K</kbd>
              </div>
              <div className="flex justify-between items-center text-xs p-2 border-b border-subtle">
                <span className="text-secondary">Toggle Focus Timer</span>
                <kbd className="search-kbd">⌘T / Ctrl+T</kbd>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
