// filterNode.js
// Demonstrates: Multiple inputs, conditional outputs, select fields

import { createNode } from './createNode';

export const FilterNode = createNode({
  type: 'filter',
  title: 'Filter',
  icon: '🔍',
  variant: 'transform',
  
  inputs: [
    { id: 'data', label: 'Data' }
  ],
  
  outputs: [
    { id: 'matched', label: 'Matched', position: 33 },
    { id: 'unmatched', label: 'Unmatched', position: 66 }
  ],
  
  fields: [
    {
      type: 'select',
      key: 'filterType',
      label: 'Filter Type',
      default: 'contains',
      options: [
        { value: 'contains', label: 'Contains' },
        { value: 'equals', label: 'Equals' },
        { value: 'startsWith', label: 'Starts With' },
        { value: 'endsWith', label: 'Ends With' },
        { value: 'regex', label: 'Regex Match' },
      ]
    },
    {
      type: 'text',
      key: 'filterValue',
      label: 'Match Pattern',
      default: '',
      placeholder: 'Enter pattern...'
    },
    {
      type: 'checkbox',
      key: 'caseSensitive',
      label: 'Case Sensitive',
      default: false
    }
  ]
});

