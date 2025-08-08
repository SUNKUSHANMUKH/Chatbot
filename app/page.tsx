// app/page.tsx

'use client';

import { useChat, type UIMessage } from '@ai-sdk/react';
import { useState, FormEvent } from 'react';

export default function Chat() {
  const { messages, sendMessage } = useChat({
    api: '/api/chat',
  });

  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input) return;

    // THE FINAL FIX IS HERE:
    // Pass a message object instead of a raw string.
    sendMessage({ role: 'user', content: input });

    setInput('');
  };

  return (
    <div className="flex flex-col w-full min-h-screen max-w-md pt-12 pb-24 mx-auto stretch">
      <div className="flex-1 overflow-y-auto">
        {messages.map((m: UIMessage) => (
          <div key={m.id} className={`whitespace-pre-wrap py-2 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block px-4 py-2 rounded-lg ${m.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'}`}>
              <span className="font-bold">{m.role === 'user' ? 'You' : 'Hyderabad Helper'}: </span>
              {m.content}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="fixed bottom-0 left-0 right-0">
        <div className="max-w-md mx-auto p-4">
          <input
            className="w-full p-3 border border-gray-300 rounded-full shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={input}
            placeholder="Ask something about Hyderabad..."
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
      </form>
    </div>
  );
}