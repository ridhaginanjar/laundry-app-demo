import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_SECTION } from '../config/laundryConfig';

const REVEAL_DELAY_CLASSES = [
  'delay-0',
  'delay-100',
  'delay-200',
  'delay-300',
  'delay-[400ms]',
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    if (!('IntersectionObserver' in window)) {
      return true;
    }
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(media.matches);
    updateMotion();
    media.addEventListener('change', updateMotion);
    return () => media.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    if (isVisible) {
      return;
    }

    const node = sectionRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      const total = TESTIMONIALS.length;
      if (!track || total === 0) {
        return;
      }

      const wrappedIndex = ((targetIndex % total) + total) % total;
      const targetCard = cardRefs.current[wrappedIndex];
      if (!targetCard) {
        return;
      }

      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const nextLeft = Math.min(targetCard.offsetLeft, maxScrollLeft);

      track.scrollTo({
        left: nextLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(wrappedIndex);
    },
    [prefersReducedMotion]
  );

  const getLeftmostVisibleIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return 0;
    }
    const scrollLeft = track.scrollLeft;
    let closestIndex = 0;
    let smallestDiff = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) {
        return;
      }
      const diff = Math.abs(card.offsetLeft - scrollLeft);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        closestIndex = index;
      }
    });

    return closestIndex;
  }, []);

  const handleNext = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      scrollToIndex(activeIndex + 1);
      return;
    }

    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    if (atEnd) {
      scrollToIndex(0);
      return;
    }

    const leftmostIndex = getLeftmostVisibleIndex();
    scrollToIndex(leftmostIndex + 1);
  }, [activeIndex, getLeftmostVisibleIndex, scrollToIndex]);

  const handlePrev = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      scrollToIndex(activeIndex - 1);
      return;
    }

    if (track.scrollLeft <= 8) {
      scrollToIndex(TESTIMONIALS.length - 1);
      return;
    }

    const leftmostIndex = getLeftmostVisibleIndex();
    scrollToIndex(Math.max(0, leftmostIndex - 1));
  }, [activeIndex, getLeftmostVisibleIndex, scrollToIndex]);

  const handleTrackScroll = () => {
    const closestIndex = getLeftmostVisibleIndex();
    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  useEffect(() => {
    if (!isVisible || isPaused || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      handleNext();
    }, 4800);

    return () => window.clearInterval(timer);
  }, [handleNext, isPaused, isVisible, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="testimoni"
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      className="bg-slate-50/70 border-b border-slate-200 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <div className="max-w-2xl">
            <h2
              id="testimonials-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {TESTIMONIALS_SECTION.title}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              {TESTIMONIALS_SECTION.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Testimoni sebelumnya"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-sky-700 hover:border-sky-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Testimoni berikutnya"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-sky-700 hover:border-sky-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          tabIndex={0}
          aria-label="Daftar testimoni pelanggan"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              handleNext();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              handlePrev();
            }
          }}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth py-2 -my-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded-2xl"
        >
          {TESTIMONIALS.map((item, index) => {
            const delayClass = REVEAL_DELAY_CLASSES[index] ?? 'delay-300';

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`w-[86%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] snap-start shrink-0 flex transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${delayClass} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <article className="group w-full bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-md hover:shadow-sky-900/5 motion-reduce:hover:translate-y-0">
                  <div className="space-y-3.5">
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center transition-colors duration-200 group-hover:bg-sky-600 group-hover:text-white">
                      <Quote
                        className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <footer className="pt-3 border-t border-slate-100">
                    <p className="font-display text-sm sm:text-base font-bold text-slate-900">
                      {item.customerName}
                    </p>
                  </footer>
                </article>
              </div>
            );
          })}
        </div>

        {/* Indikator Slide Carousel */}
        <div
          className="mt-4 flex items-center justify-center gap-1"
          role="tablist"
          aria-label="Pilih testimoni"
        >
          {TESTIMONIALS.map((item, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Lihat testimoni ${item.customerName}`}
                onClick={() => scrollToIndex(index)}
                className="min-h-[44px] px-1.5 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded-lg"
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? 'w-7 bg-sky-600'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
