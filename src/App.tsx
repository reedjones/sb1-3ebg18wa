import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { poemPages } from './data/poemData';
import { PoemPage } from './components/PoemPage';
import { PageTransition } from './components/PageTransition';
import { audioController } from './audio/AudioController';

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    audioController.initialize();
  }, []);

  const goToNext = () => {
    if (currentPage < poemPages.length - 1 && !isTransitioning) {
      setDirection('forward');
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsTransitioning(false);
      }, 800);
    }
  };

  const goToPrevious = () => {
    if (currentPage > 0 && !isTransitioning) {
      setDirection('backward');
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsTransitioning(false);
      }, 800);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!started) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, isTransitioning, started]);

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-8">
        <button
          onClick={() => {
            setStarted(true);
            audioController.resume();
          }}
          className="text-slate-300 text-2xl font-light tracking-widest hover:text-white transition-colors duration-500 border border-slate-700 px-12 py-6 hover:border-slate-500"
        >
          Begin
        </button>
      </div>
    );
  }

  const currentPageData = poemPages[currentPage];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      <div className="relative w-full h-screen">
        <PageTransition transitionType={currentPageData.transition} isExiting={isTransitioning}>
          <PoemPage page={currentPageData} isActive={!isTransitioning} />
        </PageTransition>
      </div>

      <div className="fixed bottom-8 left-0 right-0 flex justify-center items-center gap-8 z-50">
        <button
          onClick={goToPrevious}
          disabled={currentPage === 0}
          className="text-slate-500 hover:text-slate-300 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
          aria-label="Previous page"
        >
          <ChevronLeft size={32} />
        </button>

        <div className="text-slate-600 text-sm font-light tracking-widest">
          {currentPage + 1} / {poemPages.length}
        </div>

        <button
          onClick={goToNext}
          disabled={currentPage === poemPages.length - 1}
          className="text-slate-500 hover:text-slate-300 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
          aria-label="Next page"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}

export default App;
