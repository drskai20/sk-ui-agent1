import React from 'react';

export type ComponentId = 'button' | 'input' | 'status_card' | 'approval_request';

export interface ComponentProps {
  label?: string;
  description?: string;
  value?: string;
  onAction?: (action: any) => void;
}

export const ComponentRegistry: Record<ComponentId, React.FC<ComponentProps>> = {
  button: ({ label, description }) => (
    <button className="bg-white text-black p-2 rounded-md">
      {label || 'Button'}
      <p className="text-xs text-zinc-500">{description}</p>
    </button>
  ),
  input: ({ label, value, onAction }) => (
    <input
      type="text"
      defaultValue={value}
      onChange={(e) => onAction?.({ value: e.target.value })}
      className="border p-2 rounded"
      placeholder={label}
    />
  ),
  status_card: ({ description }) => (
    <div className="p-4 border border-zinc-700 rounded-lg bg-zinc-900">
      {description}
    </div>
  ),
  approval_request: ({ label, description, onAction }) => (
    <div className="p-4 border border-zinc-700 rounded-lg bg-zinc-800">
      <p className="mb-2">{description}</p>
      <div className="flex gap-2">
        <button
          onClick={() => onAction?.({ approved: true })}
          className="bg-green-600 text-white p-2 rounded"
        >
          Approve
        </button>
        <button
          onClick={() => onAction?.({ approved: false })}
          className="bg-red-600 text-white p-2 rounded"
        >
          Reject
        </button>
      </div>
    )
  )
};
