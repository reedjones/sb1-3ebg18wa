import { useEffect, useState } from 'react';
import { PoemPage as PoemPageType } from '../types';
import { audioController } from '../audio/AudioController';

interface PoemPageProps {
  page: PoemPageType;
  isActive: boolean;
}

export function PoemPage({ page, isActive }: PoemPageProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isActive) {
      setAnimate(false);
      const timer = setTimeout(() => {
        setAnimate(true);
        if (page.audioTrigger) {
          audioController.resume();
          switch (page.audioTrigger) {
            case 'click':
              audioController.playClick();
              break;
            case 'tone':
              audioController.playTone();
              break;
            case 'sweep':
              audioController.playSweep();
              break;
            case 'pulse':
              audioController.playPulse();
              break;
            case 'drone':
              audioController.playDrone();
              break;
            case 'breath':
              audioController.playBreath();
              break;
          }
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isActive, page]);

  const getPageClasses = () => {
    const base = 'flex flex-col items-center justify-center min-h-screen p-8 transition-all duration-1000';
    if (!animate) return `${base} opacity-0`;
    return `${base} opacity-100`;
  };

  const renderLine = (line: string, index: number) => {
    if (page.special === 'elongation' && line.includes('kiiing')) {
      return (
        <div key={index} className="my-4 elongation-line">
          {line.split(/(\s+)/).map((word, i) => {
            if (word.includes('kiiing')) {
              return (
                <span key={i} className="elongated-word inline-block mx-2">
                  {word}
                </span>
              );
            }
            return <span key={i}>{word}</span>;
          })}
        </div>
      );
    }

    if (page.special === 'polyrhythmic') {
      return (
        <div
          key={index}
          className="polyrhythmic-line my-8"
          style={{
            animationDelay: `${index * 0.4}s`,
            fontSize: index === 2 ? '3rem' : '1.8rem',
            fontWeight: index === 2 ? 700 : 300,
          }}
        >
          {line}
        </div>
      );
    }

    if (page.special === 'enunciation') {
      return (
        <div key={index} className="enunciation-line text-6xl font-light tracking-widest">
          {line}
        </div>
      );
    }

    if (page.special === 'incantation') {
      const isLast = index === page.lines.length - 1;
      return (
        <div
          key={index}
          className={`incantation-line my-3 ${isLast ? 'incantation-final' : ''}`}
          style={{ animationDelay: `${index * 0.3}s` }}
        >
          {line}
        </div>
      );
    }

    const styleClass = getLineStyle(index);
    return (
      <div key={index} className={`poem-line ${styleClass}`} style={{ animationDelay: `${index * 0.2}s` }}>
        {line}
      </div>
    );
  };

  const getLineStyle = (index: number) => {
    switch (page.typographyStyle) {
      case 'scattered':
        return `scattered-line-${index % 4}`;
      case 'rhythmic':
        return index % 2 === 0 ? 'rhythmic-even' : 'rhythmic-odd';
      case 'floating':
        return `floating-line-${index % 4}`;
      default:
        return 'centered-line';
    }
  };

  return (
    <div className={getPageClasses()}>
      <div className="max-w-4xl w-full">{page.lines.map((line, index) => renderLine(line, index))}</div>
    </div>
  );
}
