import {
  Binary,
  BookOpen,
  Braces,
  CircuitBoard,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  Sigma,
} from 'lucide-react';

const iconMap = {
  Binary,
  Braces,
  CircuitBoard,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  Sigma,
};

export default function SubjectIcon({ name, className = 'h-5 w-5' }) {
  const Icon = iconMap[name] || BookOpen;
  return <Icon className={className} />;
}
