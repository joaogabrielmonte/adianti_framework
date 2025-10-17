import React from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Leaf,
  Users,
  Building2,
  FileText,
  LogIn,
  Briefcase,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle,
  Recycle,
  Truck,
  Shield,
} from 'lucide-react';

const iconMap = {
  ChevronDown,
  Menu,
  X,
  Leaf,
  Users,
  Building2,
  FileText,
  LogIn,
  Briefcase,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle,
  Recycle,
  Truck,
  Shield,
};

const Icon = ({ name, className = '', size = 24, ...props }) => {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  
  return (
    <IconComponent 
      className={className} 
      size={size} 
      {...props} 
    />
  );
};

export default Icon;