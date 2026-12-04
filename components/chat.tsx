'use client';

import { useEffect, useState } from 'react';
import { ComponentRegistry } from '@/lib/components';
import { Action, Message } from '@/types/protocol';

export default function ChatComponent() {
  const [messages, setMessages] = useState<{role: string, content: string, action?: Action}[]>([]);
  const [status, setStatus] = useState('Connecting...');

  useEffect(() => {
    const establishConnection = async () => {
      try {
        const response = await fetch('/api/chat');
        const reader = response.body?.getReader();

        if (!reader) {
          setStatus('Failed to establish stream.');
          return;
        }

        setStatus('Connected');

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = new TextDecoder().decode(value);
          const lines = chunk.split('\n\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6);
              try {
                const parsed = JSON.parse(dataStr);
                setMessages(prev => [...prev, {
                  role: parsed.role,
                  content: parsed.content,
                  action: parsed.action
                }]);
              } catch (e) {
                console.error("Parse error", e);
              }
            }
          }
        }
      } catch (err) {
        console.error(err);
        setStatus('Connection Error');
      }
    };

    establishConnection();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">sk-ui-agent Chat</h1>
        <span className="text-sm text-zinc-500">{status}</span>
      </div>

      <div className="space-y-4 mb-24">
        {messages.map((m, i) => (
          <div key={i} className={`p-4 rounded-lg ${m.role === 'assistant' ? 'bg-zinc-800' : 'bg-zinc-100 text-black ml-auto'} max-w-[80%] w-fit`}>
            {m.content}
            {m.action && (
              <div className="mt-4 p-4 border border-zinc-700 rounded-lg">
                {renderAction(m.action)}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-lg">
        <div className="bg-zinc-800 border border-zinc-700 p-2 rounded-xl shadow-xl flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask the agent..."
            className="bg-transparent flex-1 outline-none p-2"
          />
          <button className="bg-white text-black p-2 rounded-lg">Send</button>
        </div>
      </div>
    </div>
  );
}

function renderAction(action: Action): ReactNode {
  switch (action.type) {
    case 'render_component':
      const comp = action.payload.componentId as any;
      if (ComponentRegistry[comp]) {
        return <ComponentRegistry[comp] {...action.payload.props} />;
      }
      break;
    case 'approval_request':
      return <ComponentRegistry.approval_request {...action.payload.props} />;
    case 'subagent_task':
      return (
        <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
          <p className="text-sm text-blue-300">Subagent Task: {action.payload.taskName}</p>
          <div className="text-xs text-blue-200/70 mt-1">Status: {action.payload.status}</div>
        </div>
      );
    default:
      return <p className="text-zinc-400">Action: {action.type}</p>;
  }
}
