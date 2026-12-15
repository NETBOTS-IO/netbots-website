"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialsSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - perView);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(id);
  }, [paused, maxIndex]);

  const safeIndex = Math.min(index, maxIndex);

  return (
    <div
      className="mt-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out [--slide-step:100%] md:[--slide-step:50%] lg:[--slide-step:33.333333%]"
          style={{
            transform: `translateX(calc(-${safeIndex} * var(--slide-step)))`,
          }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3"
            >
              <article className="flex h-full flex-col rounded-2xl border border-ink-border bg-ink-raised/60 p-8">
                <Quote className="size-8 fill-brand text-brand" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 text-base leading-relaxed sm:text-lg">
                  “{t.quote}”
                </blockquote>
                <footer className="mt-7 border-t border-ink-border pt-5">
                  <p className="font-medium text-ink-foreground">{t.name}</p>
                  <p className="mt-1 text-sm text-ink-muted">{t.role}</p>
                </footer>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial slide ${i + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                i === safeIndex ? "w-8 bg-brand" : "w-2 bg-ink-border hover:bg-ink-muted"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))}
            aria-label="Previous testimonials"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-border bg-ink-raised/70 text-ink-foreground transition-colors hover:border-brand hover:text-brand"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))}
            aria-label="Next testimonials"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-border bg-ink-raised/70 text-ink-foreground transition-colors hover:border-brand hover:text-brand"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
