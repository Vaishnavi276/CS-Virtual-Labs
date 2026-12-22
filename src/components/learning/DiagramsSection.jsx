import { lazy, Suspense } from 'react';
import { Shapes } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

const lazyDiagram = (loader, exportName) =>
  lazy(() => loader().then((mod) => ({ default: mod[exportName] })));

const loadDigitalLogic = () => import('./digitalLogicDiagrams.jsx');
const loadEngMath = () => import('./engMathDiagrams.jsx');
const loadPds = () => import('./pdsDiagrams.jsx');
const loadAlgorithms = () => import('./algorithmsDiagrams.jsx');
const loadCoa = () => import('./coaDiagrams.jsx');
const loadToc = () => import('./tocDiagrams.jsx');
const loadCompiler = () => import('./compilerDiagrams.jsx');
const loadOs = () => import('./osDiagrams.jsx');
const loadDbms = () => import('./dbmsDiagrams.jsx');
const loadCn = () => import('./computerNetworksDiagrams.jsx');

const FsmComparisonSvg = lazyDiagram(loadDigitalLogic, 'FsmComparisonSvg');
const FullAdderSvg = lazyDiagram(loadDigitalLogic, 'FullAdderSvg');
const Ieee754SingleSvg = lazyDiagram(loadDigitalLogic, 'Ieee754SingleSvg');
const Kmap3VarSvg = lazyDiagram(loadDigitalLogic, 'Kmap3VarSvg');
const Kmap4VarCornersSvg = lazyDiagram(loadDigitalLogic, 'Kmap4VarCornersSvg');
const Mod4RippleSvg = lazyDiagram(loadDigitalLogic, 'Mod4RippleSvg');
const Mux4x1Svg = lazyDiagram(loadDigitalLogic, 'Mux4x1Svg');
const TwosComplementWheelSvg = lazyDiagram(loadDigitalLogic, 'TwosComplementWheelSvg');

const CalculusMvtSvg = lazyDiagram(loadEngMath, 'CalculusMvtSvg');
const EigenTransformSvg = lazyDiagram(loadEngMath, 'EigenTransformSvg');
const GraphK4PlanarSvg = lazyDiagram(loadEngMath, 'GraphK4PlanarSvg');
const HasseDivisibilitySvg = lazyDiagram(loadEngMath, 'HasseDivisibilitySvg');
const LatticeNonLatticeSvg = lazyDiagram(loadEngMath, 'LatticeNonLatticeSvg');
const NormalDistributionSvg = lazyDiagram(loadEngMath, 'NormalDistributionSvg');
const SetVennSvg = lazyDiagram(loadEngMath, 'SetVennSvg');

const BstExampleSvg = lazyDiagram(loadPds, 'BstExampleSvg');
const HeapArraySvg = lazyDiagram(loadPds, 'HeapArraySvg');
const LinkedListSvg = lazyDiagram(loadPds, 'LinkedListSvg');
const RecursionStackSvg = lazyDiagram(loadPds, 'RecursionStackSvg');

const AsymptoticGrowthSvg = lazyDiagram(loadAlgorithms, 'AsymptoticGrowthSvg');
const ComplexityClassesSvg = lazyDiagram(loadAlgorithms, 'ComplexityClassesSvg');
const DijkstraRelaxSvg = lazyDiagram(loadAlgorithms, 'DijkstraRelaxSvg');
const DpLcsDependencySvg = lazyDiagram(loadAlgorithms, 'DpLcsDependencySvg');
const HuffmanTreeSvg = lazyDiagram(loadAlgorithms, 'HuffmanTreeSvg');
const MstCutSvg = lazyDiagram(loadAlgorithms, 'MstCutSvg');
const RecursionTreeSvg = lazyDiagram(loadAlgorithms, 'RecursionTreeSvg');
const SortingPartitionSvg = lazyDiagram(loadAlgorithms, 'SortingPartitionSvg');

const BoothFlowchartSvg = lazyDiagram(loadCoa, 'BoothFlowchartSvg');
const CpuArchitectureSvg = lazyDiagram(loadCoa, 'CpuArchitectureSvg');
const DmaArchitectureSvg = lazyDiagram(loadCoa, 'DmaArchitectureSvg');
const FlynnTaxonomySvg = lazyDiagram(loadCoa, 'FlynnTaxonomySvg');
const InstructionFormatSvg = lazyDiagram(loadCoa, 'InstructionFormatSvg');
const MemoryHierarchySvg = lazyDiagram(loadCoa, 'MemoryHierarchySvg');
const PipelineStagesSvg = lazyDiagram(loadCoa, 'PipelineStagesSvg');

const CfgParseTreeSvg = lazyDiagram(loadToc, 'CfgParseTreeSvg');
const DfaEnds01Svg = lazyDiagram(loadToc, 'DfaEnds01Svg');
const PdaArchitectureSvg = lazyDiagram(loadToc, 'PdaArchitectureSvg');
const PumpingLemmaSvg = lazyDiagram(loadToc, 'PumpingLemmaSvg');
const ReToNfaSvg = lazyDiagram(loadToc, 'ReToNfaSvg');
const TmArchitectureSvg = lazyDiagram(loadToc, 'TmArchitectureSvg');

const ActivationRecordSvg = lazyDiagram(loadCompiler, 'ActivationRecordSvg');
const BasicBlockCfgSvg = lazyDiagram(loadCompiler, 'BasicBlockCfgSvg');
const CompilerPhasesSvg = lazyDiagram(loadCompiler, 'CompilerPhasesSvg');
const LrHierarchySvg = lazyDiagram(loadCompiler, 'LrHierarchySvg');
const TacRepresentationsSvg = lazyDiagram(loadCompiler, 'TacRepresentationsSvg');

const DeadlockRagSvg = lazyDiagram(loadOs, 'DeadlockRagSvg');
const DiskStructureSvg = lazyDiagram(loadOs, 'DiskStructureSvg');
const GanttSchedulingSvg = lazyDiagram(loadOs, 'GanttSchedulingSvg');
const InodeAllocationSvg = lazyDiagram(loadOs, 'InodeAllocationSvg');
const OsArchitectureSvg = lazyDiagram(loadOs, 'OsArchitectureSvg');
const PagingTlbSvg = lazyDiagram(loadOs, 'PagingTlbSvg');
const ProcessStatesSvg = lazyDiagram(loadOs, 'ProcessStatesSvg');

const BPlusTreeSvg = lazyDiagram(loadDbms, 'BPlusTreeSvg');
const DbmsThreeSchemaSvg = lazyDiagram(loadDbms, 'DbmsThreeSchemaSvg');
const ErModelSvg = lazyDiagram(loadDbms, 'ErModelSvg');
const NormalizationLevelsSvg = lazyDiagram(loadDbms, 'NormalizationLevelsSvg');
const PrecedenceGraphSvg = lazyDiagram(loadDbms, 'PrecedenceGraphSvg');
const RecoveryLogSvg = lazyDiagram(loadDbms, 'RecoveryLogSvg');
const RelationalJoinSvg = lazyDiagram(loadDbms, 'RelationalJoinSvg');

const CrcErrorDetectionSvg = lazyDiagram(loadCn, 'CrcErrorDetectionSvg');
const DnsHttpFlowSvg = lazyDiagram(loadCn, 'DnsHttpFlowSvg');
const EncapsulationSvg = lazyDiagram(loadCn, 'EncapsulationSvg');
const EthernetFrameSvg = lazyDiagram(loadCn, 'EthernetFrameSvg');
const Ipv4PacketSvg = lazyDiagram(loadCn, 'Ipv4PacketSvg');
const OsiTcpIpSvg = lazyDiagram(loadCn, 'OsiTcpIpSvg');
const RoutingShortestPathSvg = lazyDiagram(loadCn, 'RoutingShortestPathSvg');
const SlidingWindowSvg = lazyDiagram(loadCn, 'SlidingWindowSvg');
const SubnettingSvg = lazyDiagram(loadCn, 'SubnettingSvg');
const TcpHandshakeSvg = lazyDiagram(loadCn, 'TcpHandshakeSvg');

function BasicGatesSvg() {
  return (
    <svg viewBox="0 0 660 140" className="h-auto w-full" role="img" aria-label="AND, OR, and NOT gate symbols">
      {/* AND */}
      <g transform="translate(10,15)">
        <line x1="15" y1="35" x2="55" y2="35" stroke="#475569" strokeWidth="2.2" />
        <line x1="15" y1="75" x2="55" y2="75" stroke="#475569" strokeWidth="2.2" />
        <line x1="125" y1="55" x2="165" y2="55" stroke="#4f46e5" strokeWidth="2.2" />
        <path d="M55 20 H90 A35 35 0 0 1 90 90 H55 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" />
        <text x="6" y="39" fontSize="12" fontWeight="600" fill="#334155">A</text>
        <text x="6" y="79" fontSize="12" fontWeight="600" fill="#334155">B</text>
        <text x="170" y="59" fontSize="12" fontWeight="700" fill="#4f46e5">A·B</text>
        <text x="90" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">AND Gate</text>
      </g>

      {/* OR */}
      <g transform="translate(230,15)">
        <line x1="15" y1="35" x2="59" y2="35" stroke="#475569" strokeWidth="2.2" />
        <line x1="15" y1="75" x2="59" y2="75" stroke="#475569" strokeWidth="2.2" />
        <line x1="130" y1="55" x2="165" y2="55" stroke="#4f46e5" strokeWidth="2.2" />
        <path d="M50 20 Q68 55 50 90 H82 Q115 90 132 55 Q115 20 82 20 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" />
        <text x="6" y="39" fontSize="12" fontWeight="600" fill="#334155">A</text>
        <text x="6" y="79" fontSize="12" fontWeight="600" fill="#334155">B</text>
        <text x="170" y="59" fontSize="12" fontWeight="700" fill="#4f46e5">A+B</text>
        <text x="90" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">OR Gate</text>
      </g>

      {/* NOT */}
      <g transform="translate(455,15)">
        <line x1="15" y1="55" x2="55" y2="55" stroke="#475569" strokeWidth="2.2" />
        <line x1="127" y1="55" x2="162" y2="55" stroke="#4f46e5" strokeWidth="2.2" />
        <path d="M55 23 L115 55 L55 87 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" />
        <circle cx="121" cy="55" r="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
        <text x="6" y="59" fontSize="12" fontWeight="600" fill="#334155">A</text>
        <text x="167" y="59" fontSize="12" fontWeight="700" fill="#4f46e5">A′</text>
        <text x="88" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">NOT Gate</text>
      </g>
    </svg>
  );
}

function UniversalEquivalenceSvg() {
  return (
    <svg viewBox="0 0 660 210" className="h-auto w-full" role="img" aria-label="De Morgan bubble pushing equivalence for NAND and NOR">
      {/* Row 1: NAND === Bubbled OR */}
      <g transform="translate(30,14)">
        <line x1="20" y1="28" x2="60" y2="28" stroke="#475569" strokeWidth="2" />
        <line x1="20" y1="62" x2="60" y2="62" stroke="#475569" strokeWidth="2" />
        <path d="M60 14 H92 A31 31 0 0 1 92 76 H60 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
        <circle cx="129" cy="45" r="5.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.2" />
        <line x1="135" y1="45" x2="178" y2="45" stroke="#4f46e5" strokeWidth="2" />
        <text x="90" y="92" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">NAND: (A·B)′</text>

        <text x="275" y="51" textAnchor="middle" fontSize="22" fontWeight="700" fill="#4f46e5">≡</text>

        <line x1="365" y1="28" x2="395" y2="28" stroke="#475569" strokeWidth="2" />
        <line x1="365" y1="62" x2="395" y2="62" stroke="#475569" strokeWidth="2" />
        <circle cx="401" cy="28" r="5.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.2" />
        <circle cx="401" cy="62" r="5.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.2" />
        <path d="M405 14 Q422 45 405 76 H436 Q468 76 485 45 Q468 14 436 14 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
        <line x1="485" y1="45" x2="532" y2="45" stroke="#4f46e5" strokeWidth="2" />
        <text x="448" y="92" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Bubbled OR: A′+B′</text>
      </g>

      {/* Row 2: NOR === Bubbled AND */}
      <g transform="translate(30,112)">
        <line x1="20" y1="28" x2="62" y2="28" stroke="#475569" strokeWidth="2" />
        <line x1="20" y1="62" x2="62" y2="62" stroke="#475569" strokeWidth="2" />
        <path d="M54 14 Q70 45 54 76 H84 Q114 76 130 45 Q114 14 84 14 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
        <circle cx="136" cy="45" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.2" />
        <line x1="142" y1="45" x2="178" y2="45" stroke="#0ea5e9" strokeWidth="2" />
        <text x="90" y="92" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">NOR: (A+B)′</text>

        <text x="275" y="51" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0ea5e9">≡</text>

        <line x1="365" y1="28" x2="395" y2="28" stroke="#475569" strokeWidth="2" />
        <line x1="365" y1="62" x2="395" y2="62" stroke="#475569" strokeWidth="2" />
        <circle cx="401" cy="28" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.2" />
        <circle cx="401" cy="62" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.2" />
        <path d="M407 14 H445 A31 31 0 0 1 445 76 H407 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
        <line x1="476" y1="45" x2="532" y2="45" stroke="#0ea5e9" strokeWidth="2" />
        <text x="448" y="92" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Bubbled AND: A′·B′</text>
      </g>
    </svg>
  );
}

function XorNandSvg() {
  return (
    <svg viewBox="0 0 660 220" className="h-auto w-full" role="img" aria-label="Four-NAND gate realization of XOR">
      {/* Inputs A and B */}
      <text x="22" y="54" fontSize="13" fontWeight="700" fill="#0f172a">A</text>
      <text x="22" y="176" fontSize="13" fontWeight="700" fill="#0f172a">B</text>

      {/* Main A and B buses */}
      <line x1="38" y1="50" x2="290" y2="50" stroke="#475569" strokeWidth="2" />
      <line x1="38" y1="172" x2="290" y2="172" stroke="#475569" strokeWidth="2" />

      {/* Branches into G1 */}
      <circle cx="92" cy="50" r="3.5" fill="#0f172a" />
      <circle cx="92" cy="172" r="3.5" fill="#0f172a" />
      <path d="M92 50 V98 H130" fill="none" stroke="#475569" strokeWidth="2" />
      <path d="M92 172 V124 H130" fill="none" stroke="#475569" strokeWidth="2" />

      {/* G1: NAND(A,B) */}
      <path d="M130 84 H158 A27 27 0 0 1 158 138 H130 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="191" cy="111" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
      <text x="155" y="115" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">G1</text>

      {/* Shared T1 node */}
      <line x1="196" y1="111" x2="245" y2="111" stroke="#4f46e5" strokeWidth="2.2" />
      <circle cx="245" cy="111" r="3.5" fill="#4f46e5" />
      <path d="M245 111 V78 H290" fill="none" stroke="#4f46e5" strokeWidth="2" />
      <path d="M245 111 V144 H290" fill="none" stroke="#4f46e5" strokeWidth="2" />
      <text x="218" y="102" fontSize="11" fontWeight="700" fill="#4f46e5">T1</text>

      {/* G2: NAND(A, T1) */}
      <path d="M290 37 H318 A27 27 0 0 1 318 91 H290 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="351" cy="64" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
      <text x="315" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">G2</text>

      {/* G3: NAND(B, T1) */}
      <path d="M290 131 H318 A27 27 0 0 1 318 185 H290 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx="351" cy="158" r="5" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
      <text x="315" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">G3</text>

      {/* Connections into G4 */}
      <path d="M356 64 H408 V98 H452" fill="none" stroke="#475569" strokeWidth="2" />
      <path d="M356 158 H408 V124 H452" fill="none" stroke="#475569" strokeWidth="2" />
      <text x="382" y="55" fontSize="10" fontWeight="600" fill="#475569">(AB′)′</text>
      <text x="382" y="176" fontSize="10" fontWeight="600" fill="#475569">(A′B)′</text>

      {/* G4: Output NAND */}
      <path d="M452 84 H480 A27 27 0 0 1 480 138 H452 Z" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
      <circle cx="513" cy="111" r="5" fill="#fff" stroke="#4f46e5" strokeWidth="2.2" />
      <text x="477" y="115" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">G4</text>

      {/* Output Y */}
      <line x1="518" y1="111" x2="565" y2="111" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="574" y="115" fontSize="13" fontWeight="700" fill="#4f46e5">Y = A ⊕ B</text>
    </svg>
  );
}

const diagramRenderers = {
  'basic-gates-diagram': BasicGatesSvg,
  'universal-gates-diagram': UniversalEquivalenceSvg,
  'xor-nand-diagram': XorNandSvg,
  'kmap-3var-diagram': Kmap3VarSvg,
  'kmap-4var-corners-diagram': Kmap4VarCornersSvg,
  'ieee754-single-diagram': Ieee754SingleSvg,
  'twos-complement-wheel-diagram': TwosComplementWheelSvg,
  'full-adder-diagram': FullAdderSvg,
  'mux-4x1-diagram': Mux4x1Svg,
  'mod4-ripple-diagram': Mod4RippleSvg,
  'fsm-comparison-diagram': FsmComparisonSvg,
  'set-venn-diagram': SetVennSvg,
  'hasse-divisibility-diagram': HasseDivisibilitySvg,
  'lattice-nonlattice-diagram': LatticeNonLatticeSvg,
  'graph-connectivity-diagram': GraphK4PlanarSvg,
  'eigen-transform-diagram': EigenTransformSvg,
  'calculus-mvt-diagram': CalculusMvtSvg,
  'normal-distribution-diagram': NormalDistributionSvg,
  'recursion-stack-diagram': RecursionStackSvg,
  'linked-list-diagram': LinkedListSvg,
  'bst-example-diagram': BstExampleSvg,
  'heap-array-diagram': HeapArraySvg,
  'asymptotic-growth-diagram': AsymptoticGrowthSvg,
  'sorting-partition-diagram': SortingPartitionSvg,
  'recursion-tree-diagram': RecursionTreeSvg,
  'huffman-tree-diagram': HuffmanTreeSvg,
  'dp-lcs-diagram': DpLcsDependencySvg,
  'dijkstra-relax-diagram': DijkstraRelaxSvg,
  'mst-cut-diagram': MstCutSvg,
  'complexity-classes-diagram': ComplexityClassesSvg,
  'cpu-architecture-diagram': CpuArchitectureSvg,
  'instruction-format-diagram': InstructionFormatSvg,
  'booth-flowchart-diagram': BoothFlowchartSvg,
  'pipeline-stages-diagram': PipelineStagesSvg,
  'memory-hierarchy-diagram': MemoryHierarchySvg,
  'dma-architecture-diagram': DmaArchitectureSvg,
  'flynn-taxonomy-diagram': FlynnTaxonomySvg,
  'dfa-ends-01-diagram': DfaEnds01Svg,
  're-to-nfa-diagram': ReToNfaSvg,
  'pumping-lemma-diagram': PumpingLemmaSvg,
  'cfg-parse-tree-diagram': CfgParseTreeSvg,
  'pda-architecture-diagram': PdaArchitectureSvg,
  'tm-architecture-diagram': TmArchitectureSvg,
  'compiler-phases-diagram': CompilerPhasesSvg,
  'lr-hierarchy-diagram': LrHierarchySvg,
  'tac-representations-diagram': TacRepresentationsSvg,
  'basic-block-cfg-diagram': BasicBlockCfgSvg,
  'activation-record-diagram': ActivationRecordSvg,
  'os-architecture-diagram': OsArchitectureSvg,
  'process-states-diagram': ProcessStatesSvg,
  'gantt-scheduling-diagram': GanttSchedulingSvg,
  'deadlock-rag-diagram': DeadlockRagSvg,
  'paging-tlb-diagram': PagingTlbSvg,
  'inode-allocation-diagram': InodeAllocationSvg,
  'disk-structure-diagram': DiskStructureSvg,
  'er-model-diagram': ErModelSvg,
  'relational-join-diagram': RelationalJoinSvg,
  'dbms-three-schema-diagram': DbmsThreeSchemaSvg,
  'normalization-levels-diagram': NormalizationLevelsSvg,
  'precedence-graph-diagram': PrecedenceGraphSvg,
  'recovery-log-diagram': RecoveryLogSvg,
  'bplus-tree-diagram': BPlusTreeSvg,
  'osi-tcpip-diagram': OsiTcpIpSvg,
  'encapsulation-diagram': EncapsulationSvg,
  'crc-error-detection-diagram': CrcErrorDetectionSvg,
  'sliding-window-diagram': SlidingWindowSvg,
  'ethernet-frame-diagram': EthernetFrameSvg,
  'ipv4-packet-diagram': Ipv4PacketSvg,
  'subnetting-diagram': SubnettingSvg,
  'routing-shortest-path-diagram': RoutingShortestPathSvg,
  'tcp-handshake-diagram': TcpHandshakeSvg,
  'dns-http-flow-diagram': DnsHttpFlowSvg,
};

export default function DiagramsSection({ number = '05', diagrams = [] }) {
  return (
    <SectionWrapper
      id="diagrams"
      number={number}
      title="Diagrams and Visual Explanations"
      subtitle="Annotated schematics and visual equivalences for faster intuition."
      icon={Shapes}
    >
      {diagrams.length > 0 ? (
        <div className="space-y-6">
          {diagrams.map((diagram) => {
            const Renderer = diagramRenderers[diagram.id];
            return (
              <figure
                key={diagram.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70"
              >
                <div className="border-b border-slate-200 bg-white px-5 py-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    {diagram.title}
                  </h3>
                </div>
                <div className="overflow-x-auto bg-white px-4 py-6">
                  {Renderer ? (
                    <div className="mx-auto min-w-[520px] max-w-2xl">
                      <Suspense
                        fallback={
                          <div className="flex h-36 items-center justify-center rounded-xl bg-slate-50 text-xs font-medium text-slate-500">
                            Loading diagram...
                          </div>
                        }
                      >
                        <Renderer />
                      </Suspense>
                    </div>
                  ) : null}
                </div>
                <figcaption className="space-y-1.5 border-t border-slate-200 px-5 py-4 text-sm">
                  <p className="text-slate-700">{diagram.caption}</p>
                  {diagram.takeaway && (
                    <p className="text-xs font-medium text-indigo-700">
                      Takeaway: {diagram.takeaway}
                    </p>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          Visual diagrams for this topic will be mounted here when authored.
        </p>
      )}
    </SectionWrapper>
  );
}
