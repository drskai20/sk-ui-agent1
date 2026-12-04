import { NextResponse } from 'next/server';

export const dynamic = 'error';

export async function GET(request: Request) {
  const response = new Response('Welcome to sk-ui-agent Stream', {
    headers: {
      'Content-Type': 'text/event-stream',
      'Connection': 'keep-alive',
      'Cache-Control': 'no-cache',
    },
  });

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();

      const sendEvent = (type: string, data: any) => {
        const str = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(str));
      };

      // Initial connection message
      setTimeout(() => {
        sendEvent('message', { content: 'Connected to sk-ui-agent. How can I help you today?', role: 'assistant' });
      }, 100);

      // Simulated interaction
      setTimeout(() => {
        sendEvent('message', {
          content: 'I can help you manage your tasks. Would you like to see your pending items?',
          role: 'assistant'
        });
        sendEvent('action', {
          type: 'render_component',
          payload: {
            componentId: 'status_card',
            props: { description: 'Pending Tasks: 3, Completed: 12' }
          }
        });
      }, 3000);

      setTimeout(() => {
        sendEvent('message', {
          content: 'Would you like me to approve the deployment?',
          role: 'assistant'
        });
        sendEvent('action', {
          type: 'approval_request',
          payload: {
            description: 'Deployment to production'
          }
        });
      }, 6000);

      controller.close();
    },
    cancel() {}
  });

  response.body = stream;
  return response;
}
