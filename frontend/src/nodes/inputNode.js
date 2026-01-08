// inputNode.js
// Refactored to use the BaseNode abstraction

import { createNode } from './createNode';

export const InputNode = createNode({
  type: 'customInput',
  title: 'Input',
  icon: '📥',
  variant: 'input',
  
  inputs: [],
  
  outputs: [
    { id: 'value', label: 'Value' }
  ],
  
  fields: [
    { 
      type: 'text', 
      key: 'inputName', 
      label: 'Name', 
      default: 'input_1',
      placeholder: 'Enter input name...'
    },
    { 
      type: 'select', 
      key: 'inputType', 
      label: 'Type', 
      default: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
        { value: 'Number', label: 'Number' },
        { value: 'JSON', label: 'JSON' },
      ]
    }
  ]
});
