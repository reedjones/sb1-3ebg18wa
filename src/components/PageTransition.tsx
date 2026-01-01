import { ReactNode } from 'react';
import { TransitionType } from '../types';

interface PageTransitionProps {
  children: ReactNode;
  transitionType: TransitionType;
  isExiting: boolean;
}

export function PageTransition({ children, transitionType, isExiting }: PageTransitionProps) {
  const getTransitionClass = () => {
    const baseClass = 'page-transition absolute inset-0';

    if (isExiting) {
      switch (transitionType) {
        case 'fade':
          return `${baseClass} fade-exit`;
        case 'slide':
          return `${baseClass} slide-exit`;
        case 'dissolve':
          return `${baseClass} dissolve-exit`;
        case 'morph':
          return `${baseClass} morph-exit`;
        default:
          return baseClass;
      }
    }

    switch (transitionType) {
      case 'fade':
        return `${baseClass} fade-enter`;
      case 'slide':
        return `${baseClass} slide-enter`;
      case 'dissolve':
        return `${baseClass} dissolve-enter`;
      case 'morph':
        return `${baseClass} morph-enter`;
      default:
        return baseClass;
    }
  };

  return <div className={getTransitionClass()}>{children}</div>;
}
