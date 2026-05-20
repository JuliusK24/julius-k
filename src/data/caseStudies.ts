/**
 * Case Study Data – separated from component for maintainability.
 */

export interface Phase {
  num: string;
  title: string;
  description: string;
  duration: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface ArchBlock {
  title: string;
  items: string[];
}

export interface CaseStudy {
  label: string;
  title: string;
  titleBold: string;
  subtitle: string;
  heroImage: string;
  challenge: string;
  approach: string[];
  phases: Phase[];
  architecture: ArchBlock[];
  metrics: Metric[];
  learnings: string[];
  tools: string[];
  nextProject?: { slug: string; title: string };
  theme: 'blue' | 'emerald' | 'purple';
}

export const caseStudies: Record<string, CaseStudy> = {
  'k8s-homelab': {
    label: 'Lernprojekt • Container-Orchestrierung',
    title: 'K8s Homelab',
    titleBold: '& Docker.',
    theme: 'blue',
    subtitle: 'Von der ersten Docker-Compose-Datei bis zur funktionierenden Multi-Node Kubernetes-Umgebung.',
    heroImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=80',
    challenge: 'Wie baut man als Auszubildender eine produktionsnahe Container-Umgebung auf, ohne Zugang zu teurer Cloud-Infrastruktur? Das Ziel war es, Kubernetes nicht nur theoretisch zu verstehen, sondern echte Deployments, Networking und Storage Hands-on zu erleben.',
    approach: [
      'Installation eines K3s-Clusters auf zwei recycelten Notebooks mit Ubuntu Server als Basis-OS.',
      'Schrittweiser Aufbau: Erst einzelne Container mit Docker, dann Multi-Service-Stacks mit Docker Compose, schließlich die vollständige Migration auf Kubernetes.',
      'Jeder Schritt wurde in einem Git-Repository dokumentiert und versioniert, um den Lernprozess nachvollziehbar zu machen.',
    ],
    phases: [
      { num: '01', title: 'Docker Basics', description: 'Erste Container, Images bauen, Volumes und Netzwerke verstehen.', duration: '2 Wochen' },
      { num: '02', title: 'Compose Stacks', description: 'Multi-Container-Anwendungen: Nginx + App + DB als Stack.', duration: '3 Wochen' },
      { num: '03', title: 'K3s Cluster Setup', description: 'Zwei-Node-Cluster aufsetzen, kubeconfig, erste Pods deployen.', duration: '2 Wochen' },
      { num: '04', title: 'Networking & Ingress', description: 'Traefik Ingress Controller, TLS-Terminierung, DNS-Routing.', duration: '3 Wochen' },
    ],
    architecture: [
      { title: 'Control Plane', items: ['K3s Server (Node 1)', 'etcd (embedded)', 'CoreDNS', 'Traefik Ingress'] },
      { title: 'Worker Node', items: ['K3s Agent (Node 2)', 'Container Runtime', 'kubelet', 'kube-proxy'] },
      { title: 'Storage Layer', items: ['Local Path Provisioner', 'Persistent Volumes', 'ConfigMaps', 'Secrets'] },
    ],
    metrics: [
      { value: '2', label: 'Cluster Nodes' },
      { value: '12', label: 'Deployments' },
      { value: '8', label: 'Services' },
      { value: '150+', label: 'kubectl Befehle gelernt' },
    ],
    learnings: [
      'Pods, Deployments und Services sind kein Hexenwerk – der Schlüssel ist schrittweiser Aufbau',
      'CNI, Services und Ingress-Networking ist der komplexeste, aber wertvollste Teil von Kubernetes',
      'Storage Classes und PVCs erfordern echtes Verständnis der darunterliegenden Infrastruktur',
      'kubectl wird nach hunderten Befehlen zur zweiten Natur – Muscle Memory entsteht durch Praxis',
      'YAML-Debugging ist eine eigene Disziplin – Indentation-Fehler kosten mehr Zeit als man denkt',
      'Monitoring mit kubectl top und Logs ist essentiell, bevor man Prometheus aufsetzt',
    ],
    tools: ['Kubernetes (K3s)', 'Docker', 'Docker Compose', 'kubectl', 'Helm', 'Traefik', 'Ubuntu Server', 'Git'],
    nextProject: { slug: 'ccna-labs', title: 'CCNA Network Labs' },
  },

  'ccna-labs': {
    label: 'Zertifizierungsvorbereitung • Netzwerk',
    title: 'CCNA',
    titleBold: 'Network Labs.',
    theme: 'emerald',
    subtitle: 'Strukturierte Vorbereitung auf die Cisco CCNA-Zertifizierung mit praxisnahen Laborübungen.',
    heroImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=2000&q=80',
    challenge: 'Die CCNA-Prüfung erfordert nicht nur theoretisches Wissen über Netzwerkprotokolle, sondern auch die Fähigkeit, komplexe Topologien live zu konfigurieren und Fehler systematisch über alle OSI-Layer hinweg zu diagnostizieren.',
    approach: [
      'Aufbau einer strukturierten Lernumgebung mit Cisco Packet Tracer und GNS3 für realistische Router/Switch-Simulationen.',
      'Jedes CCNA-Kapitel wurde mit einer eigenen Lab-Übung begleitet: Von einfachen Switch-Konfigurationen über VLAN-Trunking bis zu Multi-Area OSPF.',
      'Parallel dazu Wireshark-Analysen, um den realen Paketfluss sichtbar zu machen und Protokollverhalten zu verstehen.',
    ],
    phases: [
      { num: '01', title: 'Switching Fundamentals', description: 'VLANs, Trunking (802.1Q), EtherChannel, STP-Optimierung.', duration: '4 Wochen' },
      { num: '02', title: 'Routing Protocols', description: 'Static Routes, OSPF Single/Multi-Area, Route Redistribution.', duration: '5 Wochen' },
      { num: '03', title: 'Security & ACLs', description: 'Standard/Extended ACLs, Port Security, DHCP Snooping.', duration: '3 Wochen' },
      { num: '04', title: 'Troubleshooting', description: 'Systematisches Debugging Layer für Layer, show/debug Commands.', duration: '4 Wochen' },
    ],
    architecture: [
      { title: 'Core Layer', items: ['Router (OSPF Area 0)', 'Inter-VLAN Routing', 'NAT/PAT Gateway', 'Default Route'] },
      { title: 'Distribution Layer', items: ['L3 Switches', 'VLAN-Trunks', 'STP Root Bridge', 'DHCP Relay'] },
      { title: 'Access Layer', items: ['L2 Switches', 'Port Security', 'Access VLANs', 'DHCP Clients'] },
    ],
    metrics: [
      { value: '30+', label: 'Lab-Übungen' },
      { value: '5', label: 'Netzwerk-Topologien' },
      { value: '200+', label: 'CLI-Befehle' },
      { value: '7', label: 'OSI-Layer verstanden' },
    ],
    learnings: [
      'Subnetting wird nach 50+ Übungen intuitiv – es ist reine Übungssache und kein Talent',
      'OSPF und STP sind elegant, wenn man die Algorithmen (Dijkstra, BID-Election) dahinter versteht',
      'ACLs erfordern exaktes, sequenzielles Denken – die Reihenfolge der Regeln entscheidet alles',
      'Troubleshooting ist die wichtigste Fähigkeit: Layer für Layer systematisch nach oben arbeiten',
      'Wireshark-Captures machen abstrakte Protokolle greifbar – jedes Paket erzählt eine Geschichte',
      'Dokumentation jeder Topologie spart Stunden beim späteren Debugging',
    ],
    tools: ['Cisco Packet Tracer', 'GNS3', 'Wireshark', 'Cisco IOS CLI', 'OSPF', 'VLANs/STP', 'ACLs'],
    nextProject: { slug: 'ai-integration', title: 'KI-Integration' },
  },

  'ai-integration': {
    label: 'Forschungsprojekt • Künstliche Intelligenz',
    title: 'KI-Integration',
    titleBold: '& Automation.',
    theme: 'purple',
    subtitle: 'Erforschung von KI-Technologien und deren praktische Anwendung in IT-Infrastruktur und Entwicklungs-Workflows.',
    heroImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=2000&q=80',
    challenge: 'KI verändert die IT-Landschaft fundamental. Als angehender Fachinformatiker stellt sich die Frage: Wie kann man KI-Modelle sinnvoll in bestehende Infrastrukturen einbinden, ohne in den Hype-Zyklus zu verfallen? Welche Anwendungsfälle bringen echten Mehrwert?',
    approach: [
      'Systematische Evaluation verschiedener KI-APIs (Gemini, OpenAI) für praktische IT-Aufgaben: Log-Analyse, Netzwerk-Monitoring, Dokumentation.',
      'Entwicklung eines eigenen Voice-Agent-Prototypen (Wispher) mit Echtzeit-Audio-Streaming und Function Calling für Systemsteuerung.',
      'Aufbau einer Prompt-Engineering-Canvas zum visuellen Entwerfen und Testen komplexer Prompt-Ketten mit Graph-basierter Komposition.',
    ],
    phases: [
      { num: '01', title: 'API Exploration', description: 'REST-APIs von Gemini und OpenAI verstehen, Rate Limits, Token-Management.', duration: '2 Wochen' },
      { num: '02', title: 'Voice Agent (Wispher)', description: 'Live-Audio-Streaming, Function Calling, Systemintegration.', duration: '6 Wochen' },
      { num: '03', title: 'Prompt Engineering Canvas', description: 'Node-basierter Graph-Editor für Prompt-Komposition und Testing.', duration: '4 Wochen' },
      { num: '04', title: 'Infrastruktur-Integration', description: 'KI-gestützte Log-Analyse, Monitoring-Alerts, Automatisierung.', duration: 'Laufend' },
    ],
    architecture: [
      { title: 'Frontend Layer', items: ['React + TypeScript', 'Node-Graph-Editor', 'Echtzeit-Audio UI', 'WebSocket-Streams'] },
      { title: 'Agent Layer', items: ['Gemini Live API', 'Function Calling', 'Tool Dispatch', 'Session Management'] },
      { title: 'Backend Layer', items: ['Python FastAPI', 'Pipeline Executor', 'Config Management', 'File System I/O'] },
    ],
    metrics: [
      { value: '3', label: 'KI-Prototypen' },
      { value: '15+', label: 'Function Calls' },
      { value: '∞', label: 'Prompt-Iterationen' },
      { value: '1', label: 'Voice Agent live' },
    ],
    learnings: [
      'KI-APIs sind Werkzeuge, keine Magie – sauberes Prompt Engineering ist die eigentliche Kernkompetenz',
      'Function Calling transformiert LLMs von Text-Generatoren zu echten Systemakteuren',
      'Audio-Streaming in Echtzeit erfordert asynchrone Architektur und Buffer-Management',
      'Graph-basierte Prompt-Komposition macht komplexe Prompt-Ketten wartbar und testbar',
      'Die größte Herausforderung ist nicht die KI selbst, sondern die Integration in bestehende Systeme',
      'Lokale Modelle (Ollama) vs. Cloud-APIs haben fundamental unterschiedliche Tradeoffs',
    ],
    tools: ['Gemini API', 'Python', 'FastAPI', 'React', 'TypeScript', 'WebSockets', 'Ollama', 'Prompt Engineering'],
    nextProject: { slug: 'k8s-homelab', title: 'K8s Homelab & Docker' },
  },
};