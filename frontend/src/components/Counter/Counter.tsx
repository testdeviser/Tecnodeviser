import { useEffect, useRef, useState } from "react";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  padStart?: number;
  className?: string;
}

const Counter = ({
  end,
  duration = 2000,
  suffix = "",
  padStart = 0,
  className = "",
}: CounterProps) => {
  const [count, setCount] = useState(end);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    let animationFrame: number | undefined;
    const counterElement = counterRef.current;

    if (!counterElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;

          const startTime = performance.now();

          const animateCounter = (currentTime: number) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easedProgress * end);

            setCount(currentCount);

            if (progress < 1) {
              animationFrame = requestAnimationFrame(animateCounter);
            } else {
              setCount(end);
            }
          };

          animationFrame = requestAnimationFrame(animateCounter);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(counterElement);

    return () => {
      observer.disconnect();
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  const formattedCount = String(count).padStart(padStart, "0");

  return (
    <span ref={counterRef} className={className}>
      {formattedCount}
      {suffix}
    </span>
  );
};

export default Counter;
