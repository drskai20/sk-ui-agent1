import { create } from 'nanostore';

// In a real app, this would be synced via WebSockets or a dedicated state sync protocol
export const sharedState = create('sk-ui-agent-shared-state');

// Example of how to update state
export const updateState = (key: string, value: any) => {
  sharedState.set({ [key]: value });
};

export const getState = () => sharedState.get();
