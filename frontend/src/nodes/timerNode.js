// timerNode.js
// Demonstrates: Utility nodes, number inputs, sliders

import { createNode } from './createNode';

export const TimerNode = createNode({
  type: 'timer',
  title: 'Timer',
  icon: '⏱️',
  variant: 'data',
  badge: 'UTIL',
  
  inputs: [
    { id: 'trigger', label: 'Trigger' }
  ],
  
  outputs: [
    { id: 'onComplete', label: 'On Complete', position: 33 },
    { id: 'elapsed', label: 'Elapsed', position: 66 }
  ],
  
  fields: [
    {
      type: 'slider',
      key: 'delay',
      label: 'Delay',
      default: 1000,
      min: 100,
      max: 10000,
      step: 100,
      unit: 'ms'
    },
    {
      type: 'select',
      key: 'mode',
      label: 'Mode',
      default: 'delay',
      options: [
        { value: 'delay', label: 'Single Delay' },
        { value: 'interval', label: 'Interval (Repeat)' },
        { value: 'debounce', label: 'Debounce' },
        { value: 'throttle', label: 'Throttle' },
      ]
    },
    { type: 'divider' },
    {
      type: 'number',
      key: 'maxIterations',
      label: 'Max Iterations',
      default: 10,
      min: 1,
      max: 100,
      step: 1,
      placeholder: 'Max count...'
    },
    {
      type: 'checkbox',
      key: 'autoStart',
      label: 'Auto Start',
      default: false
    }
  ]
});

