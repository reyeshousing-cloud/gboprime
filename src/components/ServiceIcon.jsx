import {
  Building2,
  Landmark,
  Route,
  Droplets,
  Hammer,
  ClipboardCheck,
  KeyRound,
  ShieldCheck,
  Handshake,
  HardHat,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Building2,
  Landmark,
  Route,
  Droplets,
  Hammer,
  ClipboardCheck,
  KeyRound,
  ShieldCheck,
  Handshake,
  HardHat,
  Users,
};

export function ServiceIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICON_MAP[name] || Building2;
  return <Icon className={className} aria-hidden="true" />;
}
