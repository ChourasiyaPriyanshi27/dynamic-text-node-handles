// llmNode.js
// Refactored to use the BaseNode abstraction

import { createNode } from './createNode';

export const LLMNode = createNode({
  type: 'llm',
  title: 'LLM',
  icon: '🤖',
  variant: 'llm',
  badge: 'AI',
  
  inputs: [
    { id: 'system', label: 'System', position: 33 },
    { id: 'prompt', label: 'Prompt', position: 66 }
  ],
  
  outputs: [
    { id: 'response', label: 'Response' }
  ],
  
  fields: [
    { 
      type: 'display', 
      label: 'Description', 
      value: 'Connects to a large language model for text generation and processing.' 
    },
    {
      type: 'select',
      key: 'model',
      label: 'Model',
      default: 'gpt-4',
      options: [
        { value: 'gpt-4', label: 'GPT-4' },
        { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
        { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
        { value: 'claude-3', label: 'Claude 3' },
      ]
    },
    {
      type: 'slider',
      key: 'temperature',
      label: 'Temperature',
      default: 0.7,
      min: 0,
      max: 2,
      step: 0.1
    }
  ]
});
