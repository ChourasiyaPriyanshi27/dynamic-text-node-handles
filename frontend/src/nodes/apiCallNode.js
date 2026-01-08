// apiCallNode.js
// Demonstrates: Complex configuration, multiple outputs, badges

import { createNode } from './createNode';

export const ApiCallNode = createNode({
  type: 'apiCall',
  title: 'API Call',
  icon: '🌐',
  variant: 'api',
  badge: 'HTTP',
  
  inputs: [
    { id: 'body', label: 'Body', position: 33 },
    { id: 'headers', label: 'Headers', position: 66 }
  ],
  
  outputs: [
    { id: 'response', label: 'Response', position: 33 },
    { id: 'status', label: 'Status', position: 66 }
  ],
  
  fields: [
    {
      type: 'select',
      key: 'method',
      label: 'Method',
      default: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'PATCH', label: 'PATCH' },
        { value: 'DELETE', label: 'DELETE' },
      ]
    },
    {
      type: 'text',
      key: 'url',
      label: 'URL',
      default: '',
      placeholder: 'https://api.example.com/endpoint'
    },
    { type: 'divider' },
    {
      type: 'slider',
      key: 'timeout',
      label: 'Timeout',
      default: 30,
      min: 5,
      max: 120,
      step: 5,
      unit: 's'
    },
    {
      type: 'checkbox',
      key: 'retryOnFail',
      label: 'Retry on Failure',
      default: true
    }
  ]
});

