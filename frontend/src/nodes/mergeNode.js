// mergeNode.js
// Demonstrates: Multiple inputs, single output, select options

import { createNode } from './createNode';

export const MergeNode = createNode({
  type: 'merge',
  title: 'Merge',
  icon: '🔗',
  variant: 'transform',
  
  inputs: [
    { id: 'input1', label: 'Input 1', position: 25 },
    { id: 'input2', label: 'Input 2', position: 50 },
    { id: 'input3', label: 'Input 3', position: 75 }
  ],
  
  outputs: [
    { id: 'merged', label: 'Merged' }
  ],
  
  fields: [
    {
      type: 'select',
      key: 'mergeStrategy',
      label: 'Merge Strategy',
      default: 'concat',
      options: [
        { value: 'concat', label: 'Concatenate' },
        { value: 'array', label: 'Combine as Array' },
        { value: 'object', label: 'Merge Objects' },
        { value: 'alternate', label: 'Alternate Lines' },
      ]
    },
    {
      type: 'text',
      key: 'separator',
      label: 'Separator',
      default: '\\n',
      placeholder: 'Separator between items...'
    },
    {
      type: 'checkbox',
      key: 'skipEmpty',
      label: 'Skip Empty Inputs',
      default: true
    }
  ]
});

