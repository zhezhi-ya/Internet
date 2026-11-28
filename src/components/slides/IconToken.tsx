import React from 'react';
import {
  AlertCircle,
  Cable,
  CheckCircle2,
  Cpu,
  Film,
  Globe,
  Home,
  MapPin,
  MessageSquare,
  Music,
  Play,
  Router,
  ShieldCheck,
  Signal,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { SlideIconKey } from '../../types';

interface IconTokenProps {
  name: SlideIconKey;
  className?: string;
}

export const IconToken: React.FC<IconTokenProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'wifi':
      return <Wifi className={className} />;
    case 'signal':
      return <Signal className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'router':
      return <Router className={className} />;
    case 'cable':
      return <Cable className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'message':
      return <MessageSquare className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'play':
      return <Play className={className} />;
    case 'film':
      return <Film className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'map-pin':
      return <MapPin className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
    case 'alert':
      return <AlertCircle className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
  }
};
