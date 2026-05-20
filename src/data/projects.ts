export interface Project {
  slug: string;
  title: string;
  label: string;
  description: string;
  tags: string[];
  icon: string;
  image: string;
  theme: 'blue' | 'emerald' | 'purple';
}

export const projects: Project[] = [
  {
    slug: 'k8s-homelab',
    title: 'K8s Homelab & Docker',
    label: 'Lernprojekt • Container',
    description: 'Aufbau eines eigenen Kubernetes-Clusters im Homelab. Von der ersten Docker-Compose-Datei bis zur Multi-Node-Orchestrierung mit K3s.',
    tags: ['Kubernetes', 'Docker', 'K3s', 'Helm'],
    icon: 'Server',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    theme: 'blue',
  },
  {
    slug: 'ccna-labs',
    title: 'CCNA Network Labs',
    label: 'Zertifizierungsvorbereitung',
    description: 'Praktische Netzwerk-Simulationen mit Cisco Packet Tracer. VLAN-Konfiguration, OSPF-Routing und Firewall-Regeln in realistischen Szenarien.',
    tags: ['CCNA', 'OSPF', 'VLANs', 'Wireshark'],
    icon: 'Network',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    theme: 'emerald',
  },
  {
    slug: 'ai-integration',
    title: 'KI-Integration & Automation',
    label: 'Forschungsprojekt • KI',
    description: 'Erforschung von KI-APIs, Voice Agents und Prompt Engineering für praktische IT-Automatisierung. Vom API-Call zum funktionierenden Systemakteur.',
    tags: ['Gemini API', 'Python', 'Voice Agent', 'Prompt Engineering'],
    icon: 'Cpu',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    theme: 'purple',
  },
];