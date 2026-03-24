import React, { useState, useEffect } from 'react';
import { getLeads } from '../services/sheetsService';
import type { Lead } from '../types';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'gold9544';

interface AdminProps {
  onBack: () => void;
}

const AdminPanel: React.FC<AdminProps> = ({ onBack }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leads' | 'content'>('dashboard');
  const [leads, setLeads] = useState<(Lead & { id: string })[]>([]);

  // Content management
  const [content, setContent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mardieli_content') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (authenticated) {
      setLeads(getLeads() as (Lead & { id: string })[]);
    }
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('არასწორი მონაცემები');
    }
  };

  const saveContent = () => {
    localStorage.setItem('mardieli_content', JSON.stringify(content));
    alert('შენახულია!');
  };

  // Stats for dashboard
  const totalLeads = leads.length;
  const chatbotLeads = leads.filter((l) => l.source === 'chatbot').length;
  const contactLeads = leads.filter((l) => l.source === 'contact').length;
  const todayLeads = leads.filter(
    (l) => new Date(l.timestamp).toDateString() === new Date().toDateString()
  ).length;

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              M
            </div>
            <h1 className="text-2xl font-bold text-white">ადმინ პანელი</h1>
            <p className="text-muted text-sm mt-1">Mardieli Group</p>
          </div>

          <form onSubmit={handleLogin} className="bg-dark-200 rounded-2xl p-8 border border-white/10">
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-muted mb-2">მომხმარებელი</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white placeholder-white/30"
                  placeholder="Username"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">პაროლი</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white placeholder-white/30"
                  placeholder="Password"
                />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-light transition-colors"
              >
                შესვლა
              </button>
            </div>
          </form>

          <button onClick={onBack} className="block mx-auto mt-6 text-muted text-sm hover:text-brand transition-colors">
            მთავარ გვერდზე დაბრუნება
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Top Bar */}
      <div className="bg-dark-200 border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-sm">
            M
          </div>
          <span className="text-white font-bold tracking-wider">ADMIN</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-muted text-sm hover:text-brand transition-colors"
          >
            საიტზე დაბრუნება
          </button>
          <button
            onClick={() => setAuthenticated(false)}
            className="text-red-400 text-sm hover:text-red-300 transition-colors"
          >
            გასვლა
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-56 bg-dark-200 min-h-[calc(100vh-64px)] border-r border-white/5 p-4">
          <nav className="space-y-1">
            {[
              { key: 'dashboard' as const, label: 'დეშბორდი', icon: '📊' },
              { key: 'leads' as const, label: 'ლიდები', icon: '👥' },
              { key: 'content' as const, label: 'კონტენტი', icon: '📝' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${
                  activeTab === item.key
                    ? 'bg-brand/10 text-brand border border-brand/20'
                    : 'text-muted hover:text-white hover:bg-dark-300'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">დეშბორდი</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'სულ ლიდები', value: totalLeads, color: 'brand' },
                  { label: 'დღეს', value: todayLeads, color: 'green-400' },
                  { label: 'ჩატბოტი', value: chatbotLeads, color: 'blue-400' },
                  { label: 'ფორმა', value: contactLeads, color: 'purple-400' },
                ].map((stat, i) => (
                  <div key={i} className="bg-dark-200 border border-white/10 rounded-xl p-6">
                    <div className="text-muted text-sm mb-2">{stat.label}</div>
                    <div className={`text-3xl font-bold text-${stat.color}`}>{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Recent Leads */}
              <h3 className="text-lg font-semibold text-white mb-4">ბოლო ლიდები</h3>
              {leads.length === 0 ? (
                <div className="bg-dark-200 border border-white/10 rounded-xl p-8 text-center text-muted">
                  ჯერ არ არის ლიდები
                </div>
              ) : (
                <div className="bg-dark-200 border border-white/10 rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-sm text-muted font-medium">სახელი</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">ტელეფონი</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">წყარო</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">თარიღი</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.slice(-5).reverse().map((lead) => (
                        <tr key={lead.id} className="border-b border-white/5 hover:bg-dark-300/50">
                          <td className="p-4 text-sm text-white">{lead.name || '—'}</td>
                          <td className="p-4 text-sm text-white">{lead.phone || '—'}</td>
                          <td className="p-4 text-sm">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              lead.source === 'chatbot' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'
                            }`}>
                              {lead.source === 'chatbot' ? 'ჩატბოტი' : 'ფორმა'}
                            </span>
                          </td>
                          <td className="p-4 text-sm text-muted">
                            {new Date(lead.timestamp).toLocaleDateString('ka-GE')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Leads */}
          {activeTab === 'leads' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">ლიდები</h2>
                <span className="text-muted text-sm">სულ: {leads.length}</span>
              </div>
              {leads.length === 0 ? (
                <div className="bg-dark-200 border border-white/10 rounded-xl p-8 text-center text-muted">
                  ჯერ არ არის ლიდები. როდესაც მომხმარებელი გამოაგზავნის ფორმას ან ჩატბოტით დატოვებს საკონტაქტო მონაცემებს, ისინი აქ გამოჩნდება.
                </div>
              ) : (
                <div className="bg-dark-200 border border-white/10 rounded-xl overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-sm text-muted font-medium">სახელი</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">ტელეფონი</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">ელ-ფოსტა</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">შეტყობინება</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">წყარო</th>
                        <th className="text-left p-4 text-sm text-muted font-medium">თარიღი</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...leads].reverse().map((lead) => (
                        <tr key={lead.id} className="border-b border-white/5 hover:bg-dark-300/50">
                          <td className="p-4 text-sm text-white">{lead.name || '—'}</td>
                          <td className="p-4 text-sm text-white">{lead.phone || '—'}</td>
                          <td className="p-4 text-sm text-white">{lead.email || '—'}</td>
                          <td className="p-4 text-sm text-muted max-w-[200px] truncate">{lead.message || '—'}</td>
                          <td className="p-4 text-sm">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              lead.source === 'chatbot' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'
                            }`}>
                              {lead.source === 'chatbot' ? 'ჩატბოტი' : 'ფორმა'}
                            </span>
                          </td>
                          <td className="p-4 text-sm text-muted whitespace-nowrap">
                            {new Date(lead.timestamp).toLocaleString('ka-GE')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Content Editor */}
          {activeTab === 'content' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">კონტენტის რედაქტორი</h2>
              <div className="bg-dark-200 border border-white/10 rounded-xl p-6 space-y-6">
                <div>
                  <label className="block text-sm text-muted mb-2">მთავარი სათაური</label>
                  <input
                    type="text"
                    value={content.heroTitle || 'ვაშენებთ მომავალს'}
                    onChange={(e) => setContent({ ...content, heroTitle: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">მთავარი ქვესათაური</label>
                  <input
                    type="text"
                    value={content.heroSubtitle || '50,000+ კვ.მ • 6 პროექტი • 500+ ოჯახი'}
                    onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">"ჩვენს შესახებ" ტექსტი</label>
                  <textarea
                    rows={4}
                    value={content.aboutText || ''}
                    onChange={(e) => setContent({ ...content, aboutText: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white resize-none"
                    placeholder="ჩვენს შესახებ ტექსტი..."
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">ტელეფონი</label>
                  <input
                    type="text"
                    value={content.phone || '+995 555 123 456'}
                    onChange={(e) => setContent({ ...content, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">ელ-ფოსტა</label>
                  <input
                    type="text"
                    value={content.email || 'info@mardieli.ge'}
                    onChange={(e) => setContent({ ...content, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-300 border border-white/10 text-white"
                  />
                </div>
                <button
                  onClick={saveContent}
                  className="px-8 py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-light transition-colors"
                >
                  შენახვა
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
