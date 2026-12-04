export type MessageRole = 'user' | 'assistant' | 'system' | 'tool' | 'action';

export interface Message {
  role: MessageRole;
  content: string;
  id: string;
  timestamp: number;
}

/**
 * Actions represent non-textual interactions, such as:
 * - Rendering a specific UI component (Generative UI)
 * - Triggering a tool
 * - Requesting human approval
 */
export type ActionType =
  | 'render_component'
  | 'trigger_tool'
  | 'request_approval'
  | 'update_state'
  | 'subagent_task';

export interface Action {
  type: ActionType;
  payload: any;
  id: string;
}

/**
 * The standard response from the framework, which can contain
 * both a message and an action.
 */
export interface AgentResponse {
  message?: Message;
  action?: Action;
}

/**
 * SSE Event Types
 */
export type SSE_EVENT_TYPE = 'message' | 'action' | 'status' | 'error';

export interface SSE_EVENT {
  type: SSE_EVENT_TYPE;
  data: any;
}
