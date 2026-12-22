const topicLoaders = {
  'digital-logic/logic-gates': () => import('./logicGates.js').then((m) => m.logicGatesLesson),
  'digital-logic/boolean-algebra-kmaps': () => import('./booleanAlgebraKmaps.js').then((m) => m.booleanAlgebraKmapsLesson),
  'digital-logic/number-representations': () => import('./numberRepresentations.js').then((m) => m.numberRepresentationsLesson),
  'digital-logic/combinational-circuits': () => import('./combinationalCircuits.js').then((m) => m.combinationalCircuitsLesson),
  'digital-logic/sequential-circuits': () => import('./sequentialCircuits.js').then((m) => m.sequentialCircuitsLesson),
  'engineering-mathematics/propositional-first-order-logic': () => import('./propositionalLogic.js').then((m) => m.propositionalLogicLesson),
  'engineering-mathematics/sets-relations-functions': () => import('./setsRelationsFunctions.js').then((m) => m.setsRelationsFunctionsLesson),
  'engineering-mathematics/partial-orders-lattices': () => import('./partialOrdersLattices.js').then((m) => m.partialOrdersLatticesLesson),
  'engineering-mathematics/monoids-and-groups': () => import('./monoidsAndGroups.js').then((m) => m.monoidsAndGroupsLesson),
  'engineering-mathematics/graph-theory': () => import('./graphTheory.js').then((m) => m.graphTheoryLesson),
  'engineering-mathematics/combinatorics': () => import('./combinatorics.js').then((m) => m.combinatoricsLesson),
  'engineering-mathematics/linear-algebra': () => import('./linearAlgebra.js').then((m) => m.linearAlgebraLesson),
  'engineering-mathematics/calculus': () => import('./calculus.js').then((m) => m.calculusLesson),
  'engineering-mathematics/probability-and-statistics': () => import('./probabilityStatistics.js').then((m) => m.probabilityStatisticsLesson),
  'programming-and-data-structures/programming-in-c': () => import('./programmingInC.js').then((m) => m.programmingInCLesson),
  'programming-and-data-structures/recursion': () => import('./recursion.js').then((m) => m.recursionLesson),
  'programming-and-data-structures/arrays-stacks-queues': () => import('./arraysStacksQueues.js').then((m) => m.arraysStacksQueuesLesson),
  'programming-and-data-structures/linked-lists': () => import('./linkedLists.js').then((m) => m.linkedListsLesson),
  'programming-and-data-structures/trees-and-bst': () => import('./treesAndBst.js').then((m) => m.treesAndBstLesson),
  'programming-and-data-structures/binary-heaps': () => import('./binaryHeaps.js').then((m) => m.binaryHeapsLesson),
  'programming-and-data-structures/graphs': () => import('./graphs.js').then((m) => m.graphsLesson),
  'programming-and-data-structures/hashing': () => import('./hashing.js').then((m) => m.hashingLesson),
  'algorithms/algorithm-analysis': () => import('./algorithmAnalysis.js').then((m) => m.algorithmAnalysisLesson),
  'algorithms/searching-and-sorting': () => import('./searchingAndSorting.js').then((m) => m.searchingAndSortingLesson),
  'algorithms/divide-and-conquer': () => import('./divideAndConquer.js').then((m) => m.divideAndConquerLesson),
  'algorithms/greedy-algorithms': () => import('./greedyAlgorithms.js').then((m) => m.greedyAlgorithmsLesson),
  'algorithms/dynamic-programming': () => import('./dynamicProgramming.js').then((m) => m.dynamicProgrammingLesson),
  'algorithms/graph-algorithms': () => import('./graphAlgorithms.js').then((m) => m.graphAlgorithmsLesson),
  'algorithms/minimum-spanning-trees': () => import('./minimumSpanningTrees.js').then((m) => m.minimumSpanningTreesLesson),
  'algorithms/computational-complexity': () => import('./computationalComplexity.js').then((m) => m.computationalComplexityLesson),
  'computer-organization-and-architecture/basic-computer-organization': () => import('./basicComputerOrg.js').then((m) => m.basicComputerOrgLesson),
  'computer-organization-and-architecture/machine-instructions-addressing': () => import('./machineInstructions.js').then((m) => m.machineInstructionsLesson),
  'computer-organization-and-architecture/computer-arithmetic': () => import('./computerArithmetic.js').then((m) => m.computerArithmeticLesson),
  'computer-organization-and-architecture/processor-pipelining': () => import('./processorPipelining.js').then((m) => m.processorPipeliningLesson),
  'computer-organization-and-architecture/memory-hierarchy-cache': () => import('./memoryHierarchyCache.js').then((m) => m.memoryHierarchyCacheLesson),
  'computer-organization-and-architecture/io-organization': () => import('./ioOrganization.js').then((m) => m.ioOrganizationLesson),
  'computer-organization-and-architecture/multiprocessors-parallel': () => import('./multiprocessorsParallel.js').then((m) => m.multiprocessorsParallelLesson),
  'theory-of-computation/finite-automata': () => import('./finiteAutomata.js').then((m) => m.finiteAutomataLesson),
  'theory-of-computation/regular-expressions-languages': () => import('./regularExpressions.js').then((m) => m.regularExpressionsLesson),
  'theory-of-computation/properties-regular-languages': () => import('./regularProperties.js').then((m) => m.regularPropertiesLesson),
  'theory-of-computation/context-free-grammars': () => import('./contextFreeGrammars.js').then((m) => m.contextFreeGrammarsLesson),
  'theory-of-computation/pushdown-automata': () => import('./pushdownAutomata.js').then((m) => m.pushdownAutomataLesson),
  'theory-of-computation/turing-machines-decidability': () => import('./turingMachinesDecidability.js').then((m) => m.turingMachinesDecidabilityLesson),
  'compiler-design/lexical-analysis': () => import('./lexicalAnalysis.js').then((m) => m.lexicalAnalysisLesson),
  'compiler-design/syntax-analysis': () => import('./syntaxAnalysis.js').then((m) => m.syntaxAnalysisLesson),
  'compiler-design/sdt-intermediate-code': () => import('./sdtIntermediateCode.js').then((m) => m.sdtIntermediateCodeLesson),
  'compiler-design/code-optimization': () => import('./codeOptimization.js').then((m) => m.codeOptimizationLesson),
  'compiler-design/runtime-code-generation': () => import('./runtimeCodeGen.js').then((m) => m.runtimeCodeGenLesson),
  'operating-systems/os-fundamentals': () => import('./osFundamentals.js').then((m) => m.osFundamentalsLesson),
  'operating-systems/process-management-threads': () => import('./processManagement.js').then((m) => m.processManagementLesson),
  'operating-systems/cpu-scheduling': () => import('./cpuScheduling.js').then((m) => m.cpuSchedulingLesson),
  'operating-systems/synchronization-deadlocks': () => import('./syncDeadlocks.js').then((m) => m.syncDeadlocksLesson),
  'operating-systems/memory-virtual-memory': () => import('./memoryVirtualMemory.js').then((m) => m.memoryVirtualMemoryLesson),
  'operating-systems/file-systems': () => import('./fileSystems.js').then((m) => m.fileSystemsLesson),
  'operating-systems/io-disk-scheduling': () => import('./ioDiskScheduling.js').then((m) => m.ioDiskSchedulingLesson),
  'databases/dbms-fundamentals-er': () => import('./dbmsFundamentalsEr.js').then((m) => m.dbmsFundamentalsErLesson),
  'databases/relational-model-algebra': () => import('./relationalModelAlgebra.js').then((m) => m.relationalModelAlgebraLesson),
  'databases/sql-database-queries': () => import('./sqlDatabaseQueries.js').then((m) => m.sqlDatabaseQueriesLesson),
  'databases/normalization-fds': () => import('./normalizationFds.js').then((m) => m.normalizationFdsLesson),
  'databases/transactions-concurrency': () => import('./transactionsConcurrency.js').then((m) => m.transactionsConcurrencyLesson),
  'databases/recovery-serializability': () => import('./recoverySerializability.js').then((m) => m.recoverySerializabilityLesson),
  'databases/indexing-bplus-trees': () => import('./indexingBplusTrees.js').then((m) => m.indexingBplusTreesLesson),
  'computer-networks/network-fundamentals': () => import('./networkFundamentals.js').then((m) => m.networkFundamentalsLesson),
  'computer-networks/data-link-layer': () => import('./dataLinkLayer.js').then((m) => m.dataLinkLayerLesson),
  'computer-networks/mac-lan-switching': () => import('./macLanSwitching.js').then((m) => m.macLanSwitchingLesson),
  'computer-networks/network-layer-routing': () => import('./networkLayerRouting.js').then((m) => m.networkLayerRoutingLesson),
  'computer-networks/transport-layer': () => import('./transportLayer.js').then((m) => m.transportLayerLesson),
  'computer-networks/application-layer': () => import('./applicationLayer.js').then((m) => m.applicationLayerLesson),
};

const topicCache = new Map();

export function hasTopicContent(subjectId, topicId) {
  return Boolean(topicLoaders[`${subjectId}/${topicId}`]);
}

export function getCachedTopicContent(subjectId, topicId) {
  return topicCache.get(`${subjectId}/${topicId}`) || null;
}

export async function loadTopicContent(subjectId, topicId) {
  const key = `${subjectId}/${topicId}`;
  if (topicCache.has(key)) {
    return topicCache.get(key);
  }
  const loader = topicLoaders[key];
  if (!loader) return null;
  const lesson = await loader();
  topicCache.set(key, lesson);
  return lesson;
}
