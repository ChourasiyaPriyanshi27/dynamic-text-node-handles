// nodes/index.js
// Central registry and exports for all pipeline nodes

// Core abstraction imports
import { BaseNode } from './BaseNode';
import { createNode } from './createNode';
import * as NodeFields from './NodeFields';

// Import all node components
import { InputNode } from './inputNode';
import { OutputNode } from './outputNode';
import { LLMNode } from './llmNode';
import { TextNode } from './textNode';

// New nodes created with the abstraction
import { FilterNode } from './filterNode';
import { MergeNode } from './mergeNode';
import { ApiCallNode } from './apiCallNode';
import { ConditionalNode } from './conditionalNode';
import { TimerNode } from './timerNode';

// Core abstraction exports
export { BaseNode, createNode };
export const { 
  TextField, 
  TextArea, 
  SelectField, 
  NumberField, 
  SliderField, 
  CheckboxField,
  DisplayField,
  TagsField,
  Divider,
  useNodeState 
} = NodeFields;

// Re-export all nodes
export { 
  InputNode, 
  OutputNode, 
  LLMNode, 
  TextNode,
  FilterNode,
  MergeNode,
  ApiCallNode,
  ConditionalNode,
  TimerNode,
};

/**
 * nodeTypes - Registry object mapping type IDs to components
 * Use this directly with ReactFlow's nodeTypes prop
 */
export const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  filter: FilterNode,
  merge: MergeNode,
  apiCall: ApiCallNode,
  conditional: ConditionalNode,
  timer: TimerNode,
};

/**
 * nodeRegistry - Metadata for each node type (for toolbar, etc.)
 */
export const nodeRegistry = [
  { type: 'customInput', label: 'Input', category: 'io', icon: '📥' },
  { type: 'customOutput', label: 'Output', category: 'io', icon: '📤' },
  { type: 'llm', label: 'LLM', category: 'ai', icon: '🤖' },
  { type: 'text', label: 'Text', category: 'data', icon: '📝' },
  { type: 'filter', label: 'Filter', category: 'transform', icon: '🔍' },
  { type: 'merge', label: 'Merge', category: 'transform', icon: '🔗' },
  { type: 'apiCall', label: 'API Call', category: 'io', icon: '🌐' },
  { type: 'conditional', label: 'Conditional', category: 'logic', icon: '⚡' },
  { type: 'timer', label: 'Timer', category: 'utility', icon: '⏱️' },
];

/**
 * getNodesByCategory - Helper to filter nodes by category
 */
export const getNodesByCategory = (category) => {
  return nodeRegistry.filter(node => node.category === category);
};

/**
 * getAllCategories - Get unique categories
 */
export const getAllCategories = () => {
  return [...new Set(nodeRegistry.map(node => node.category))];
};
