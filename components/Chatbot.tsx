import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { getChatbotResponse } from '../services/geminiService';
import { submitToSheets } from '../services/sheetsService';

const Chatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      text: '<p>გამარჯობა! მე ვარ Mardieli Group-ის ვირტუალური ასისტენტი.</p><p>როგორ შემიძლია დაგეხმაროთ? შეგიძლიათ იკითხოთ ჩვენი პროექტების, ფასების ან ლოკაციების შესახებ.</p>',
      sender: 'bot',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [contactCollected, setContactCollected] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '' });
  const [showContactForm, setShowContactForm] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Show contact form after 3 user messages
  useEffect(() => {
    const userMsgCount = messages.filter((m) => m.sender === 'user').length;
    if (userMsgCount >= 3 && !contactCollected && !showContactForm) {
      setShowContactForm(true);
    }
  }, [messages, contactCollected, showContactForm]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, text: text.trim(), sender: 'user' };
    setMessages((p) => [...p, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    try {
      const response = await getChatbotResponse(text, history);
      setMessages((p) => [...p, { id: `b-${Date.now()}`, text: response, sender: 'bot' }]);
    } catch {
      setMessages((p) => [
        ...p,
        { id: `e-${Date.now()}`, text: '<p>ბოდიშს გიხდით, დაფიქსირდა შეცდომა. სცადეთ მოგვიანებით.</p>', sender: 'bot' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleContactSubmit = async () => {
    if (!contactForm.name || !contactForm.phone) return;
    await submitToSheets({
      ...contactForm,
      message: 'Chatbot lead',
      source: 'chatbot',
      timestamp: new Date().toISOString(),
    });
    setContactCollected(true);
    setShowContactForm(false);
    setMessages((p) => [
      ...p,
      {
        id: `b-contact-${Date.now()}`,
        text: `<p>მადლობა, ${contactForm.name}! თქვენი საკონტაქტო ინფორმაცია მიღებულია. ჩვენი გუნდი მალე დაგიკავშირდებათ.</p>`,
        sender: 'bot',
      },
    ]);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-brand text-white flex items-center justify-center shadow-lg transition-all duration-500 hover:scale-110 ${
          open ? 'rotate-0' : 'animate-bounce'
        }`}
        style={{
          boxShadow: '0 0 30px rgba(219, 106, 39, 0.4), 0 0 60px rgba(219, 106, 39, 0.15)',
          animationDuration: '2s',
        }}
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>

      {/* Chat Panel */}
      <div
        className={`fixed bottom-24 right-6 z-[90] w-[360px] max-w-[calc(100vw-48px)] rounded-2xl bg-dark-200 border border-white/10 shadow-2xl transition-all duration-500 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{ maxHeight: '500px' }}
      >
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm">
            M
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Mardieli ასისტენტი</div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-muted">ონლაინ</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="p-4 overflow-y-auto" style={{ height: '320px' }}>
          <div className="space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                    msg.sender === 'user'
                      ? 'bg-brand text-white rounded-br-md'
                      : 'bg-dark-300 text-white/90 rounded-bl-md'
                  }`}
                >
                  {msg.sender === 'user' ? (
                    <p>{msg.text}</p>
                  ) : (
                    <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-dark-300 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                  <span className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {/* Contact collection form */}
            {showContactForm && !contactCollected && (
              <div className="bg-dark-300 rounded-2xl p-4 border border-brand/20">
                <p className="text-sm text-white mb-3">გსურთ, ჩვენმა გუნდმა დაგიკავშირდეთ?</p>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="სახელი *"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-dark-400 border border-white/10 text-white text-sm placeholder-white/30"
                  />
                  <input
                    type="tel"
                    placeholder="ტელეფონი *"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-dark-400 border border-white/10 text-white text-sm placeholder-white/30"
                  />
                  <input
                    type="email"
                    placeholder="ელ-ფოსტა"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-dark-400 border border-white/10 text-white text-sm placeholder-white/30"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleContactSubmit}
                      className="flex-1 py-2 bg-brand text-white text-sm rounded-lg hover:bg-brand-light transition-colors"
                    >
                      გაგზავნა
                    </button>
                    <button
                      onClick={() => setShowContactForm(false)}
                      className="px-3 py-2 text-muted text-sm rounded-lg hover:text-white transition-colors"
                    >
                      არა
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3 border-t border-white/10 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="დაწერეთ შეტყობინება..."
            disabled={isLoading}
            className="flex-1 px-4 py-2.5 rounded-xl bg-dark-300 border border-white/10 text-white text-sm placeholder-white/30 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center hover:bg-brand-light transition-colors disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
