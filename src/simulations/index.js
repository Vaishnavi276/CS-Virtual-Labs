import { lazy } from 'react';

const simulationLoaders = {
  'logic-gates': () => import('./LogicGatesLab.jsx'),
  'number-systems': () => import('./NumberSystemLab.jsx'),
  'truth-table': () => import('./TruthTableLab.jsx'),
  'stack-queue': () => import('./StackQueueLab.jsx'),
  'linked-list': () => import('./LinkedListLab.jsx'),
  'tree-traversal': () => import('./TreeTraversalLab.jsx'),
  'binary-heap': () => import('./BinaryHeapLab.jsx'),
  'graph-traversal': () => import('./GraphTraversalLab.jsx'),
  'hash-table': () => import('./HashTableLab.jsx'),
  'complexity-comparison': () => import('./ComplexityComparisonLab.jsx'),
  'sorting-visualizer': () => import('./SortingVisualizerLab.jsx'),
  'binary-search': () => import('./BinarySearchLab.jsx'),
  'greedy-knapsack': () => import('./GreedyKnapsackLab.jsx'),
  'dp-table': () => import('./DpTableLab.jsx'),
  'shortest-path': () => import('./ShortestPathLab.jsx'),
  'mst-visualizer': () => import('./MstLab.jsx'),
  'instruction-cycle': () => import('./InstructionCycleLab.jsx'),
  'addressing-modes': () => import('./AddressingModesLab.jsx'),
  'booth-multiplier': () => import('./BoothMultiplierLab.jsx'),
  'pipeline-simulator': () => import('./PipelineLab.jsx'),
  'cache-mapping': () => import('./CacheMappingLab.jsx'),
  'dma-io': () => import('./DmaIoLab.jsx'),
  'amdahl-law': () => import('./AmdahlLawLab.jsx'),
  'dfa-nfa-simulator': () => import('./DfaNfaLab.jsx'),
  'nfa-to-dfa': () => import('./NfaToDfaLab.jsx'),
  'cfg-derivation': () => import('./CfgDerivationLab.jsx'),
  'pda-stack': () => import('./PdaStackLab.jsx'),
  'turing-machine': () => import('./TuringMachineLab.jsx'),
  'lexical-analyzer': () => import('./LexicalAnalyzerLab.jsx'),
  'll1-parser': () => import('./ParserLab.jsx'),
  'three-address-code': () => import('./ThreeAddressCodeLab.jsx'),
  'dag-optimization': () => import('./DagOptimizationLab.jsx'),
  'register-allocation': () => import('./RegisterAllocationLab.jsx'),
  'process-state-sim': () => import('./ProcessStateLab.jsx'),
  'cpu-scheduling-sim': () => import('./CpuSchedulingLab.jsx'),
  'bankers-algorithm': () => import('./BankersAlgorithmLab.jsx'),
  'page-replacement': () => import('./PageReplacementLab.jsx'),
  'disk-scheduling': () => import('./DiskSchedulingLab.jsx'),
  'er-diagram-builder': () => import('./ErDiagramBuilderLab.jsx'),
  'relational-algebra': () => import('./RelationalAlgebraLab.jsx'),
  'sql-playground': () => import('./SqlPlaygroundLab.jsx'),
  'fd-closure': () => import('./FdClosureLab.jsx'),
  'serializability-lab': () => import('./SerializabilityLab.jsx'),
  'bplus-tree': () => import('./BPlusTreeLab.jsx'),
  'network-layer-lab': () => import('./NetworkLayerLab.jsx'),
  'crc-calculator-lab': () => import('./CrcCalculatorLab.jsx'),
  'sliding-window-lab': () => import('./SlidingWindowLab.jsx'),
  'subnetting-lab': () => import('./SubnettingLab.jsx'),
  'routing-algorithm-lab': () => import('./RoutingAlgorithmLab.jsx'),
  'tcp-handshake-lab': () => import('./TcpHandshakeLab.jsx'),
};

const lazyCache = new Map();

export function hasSimulation(simulationId) {
  return Boolean(simulationId && simulationLoaders[simulationId]);
}

export function getSimulationComponent(simulationId) {
  if (!simulationId || !simulationLoaders[simulationId]) return null;
  if (!lazyCache.has(simulationId)) {
    lazyCache.set(simulationId, lazy(simulationLoaders[simulationId]));
  }
  return lazyCache.get(simulationId);
}
