// conditionalNode.js
// Demonstrates: Logic branching, multiple outputs, display fields

import { createNode } from './createNode';

export const ConditionalNode = createNode({
  type: 'conditional',
  title: 'Conditional',
  icon: '⚡',
  variant: 'logic',
  
  inputs: [
    { id: 'value', label: 'Value' }
  ],
  
  outputs: [
    { id: 'true', label: 'True', position: 33 },
    { id: 'false', label: 'False', position: 66 }
  ],
  
  fields: [
    {
      type: 'display',
      label: 'Logic',
      value: 'Routes data based on a condition evaluation'
    },
    {
      type: 'select',
      key: 'operator',
      label: 'Operator',
      default: 'equals',
      options: [
        { value: 'equals', label: '= Equals' },
        { value: 'notEquals', label: '≠ Not Equals' },
        { value: 'contains', label: '⊃ Contains' },
        { value: 'greaterThan', label: '> Greater Than' },
        { value: 'lessThan', label: '< Less Than' },
        { value: 'isEmpty', label: '∅ Is Empty' },
        { value: 'isNotEmpty', label: '∃ Is Not Empty' },
      ]
    },
    {
      type: 'text',
      key: 'compareValue',
      label: 'Compare To',
      default: '',
      placeholder: 'Value to compare against...'
    },
    { type: 'divider' },
    {
      type: 'tags',
      label: 'Outputs',
      tags: ['True Branch', 'False Branch']
    }
  ]
});

