import { useState, useRef, useCallback } from 'react';

export default function BeforeAfterSlider({ beforeImage, afterImage, title }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);

  const updateSlider = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pos = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pos);
  }, []);

  const onMouseDown = (e) => { setDragging(true); updateSlider(e.clientX); };
  const onMouseMove = (e) => { if (dragging) updateSlider(e.clientX); };
  const onMouseUp = () => setDragging(false);
  const onTouchMove = (e) => { updateSlider(e.touches[0].clientX); };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] overflow-hidden rounded-xl select-none cursor-col-resize"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
      onTouchStart={(e) => updateSlider(e.touches[0].clientX)}
    >
      {/* After (base layer) */}
      <img src={afterImage} alt={`${title} - After`} className="absolute inset-0 w-full h-full object-cover" draggable={false} />

      {/* Before (clipped overlay) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
        <img src={beforeImage} alt={`${title} - Before`} className="absolute inset-0 w-full h-full object-cover" style={{ width: `${10000 / sliderPos}%`, maxWidth: 'none' }} draggable={false} />
      </div>

      {/* Labels */}
      <div className="absolute top-3 left-3 bg-ink-navy/80 text-white tech-label px-2 py-1 rounded pointer-events-none">BEFORE</div>
      <div className="absolute top-3 right-3 bg-safety-orange/90 text-white tech-label px-2 py-1 rounded pointer-events-none">AFTER</div>

      {/* Divider line */}
      <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl pointer-events-none" style={{ left: `${sliderPos}%` }} />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-2xl border-2 border-safety-orange flex items-center justify-center pointer-events-none z-10"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="flex gap-0.5">
          <div className="w-0.5 h-4 bg-ink-navy rounded" />
          <div className="w-0.5 h-4 bg-ink-navy rounded" />
        </div>
      </div>
    </div>
  );
}