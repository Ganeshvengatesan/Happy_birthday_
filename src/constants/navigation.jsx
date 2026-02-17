import React from 'react';
import { 
  Home, 
  Heart, 
  Gift, 
  Map as MapIcon, 
  PartyPopper 
} from 'lucide-react';

export const MENU_ITEMS = [
  { 
    id: 'home', 
    name: 'Home', 
    icon: <Home className="w-5 h-5" />, 
    path: '/', 
    description: 'Welcome to this special celebration' 
  },
  { 
    id: 'memories', 
    name: 'Sweet Memories', 
    icon: <Heart className="w-5 h-5" />, 
    path: '/memories', 
    description: 'Relive beautiful moments together' 
  },
  { 
    id: 'surprise', 
    name: 'Surprise', 
    icon: <Gift className="w-5 h-5" />, 
    path: '/surprise', 
    description: 'Something special waiting for you' 
  },
  { 
    id: 'journey', 
    name: 'The Journey', 
    icon: <MapIcon className="w-5 h-5" />, 
    path: '/journey', 
    description: 'A story of love and joy' 
  },
  { 
    id: 'finale', 
    name: 'Finale', 
    icon: <PartyPopper className="w-5 h-5" />, 
    path: '/finale', 
    description: 'A grand celebration of life' 
  },
];
