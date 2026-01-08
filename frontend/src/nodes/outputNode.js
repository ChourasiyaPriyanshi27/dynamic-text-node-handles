// outputNode.js
// Refactored to use the BaseNode abstraction

import { createNode } from './createNode';

export const OutputNode = createNode({
  type: 'customOutput',
  title: 'Output',
  icon: '📤',
  variant: 'output',
  
  inputs: [
    { id: 'value', label: 'Value' }
  ],
  
  outputs: [],
  
  fields: [
    { 
      type: 'text', 
      key: 'outputName', 
      label: 'Name', 
      default: 'output_1',
      placeholder: 'Enter output name...'
    },
    { 
      type: 'select', 
      key: 'outputType', 
      label: 'Type', 
      default: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
        { value: 'File', label: 'File' },
        { value: 'JSON', label: 'JSON' },
      ]
    }
  ]
});
