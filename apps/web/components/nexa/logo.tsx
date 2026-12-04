/**
 * The Tesseract mark: a hypercube drawn as an outer hexagonal cube with a smaller cube inside,
 * each corner joined to its partner. Hairline strokes that stay 1px at any size. Inherits colour.
 */
export function TesseractMark({ size = 24, className, weight = 1 }: { size?: number; className?: string; weight?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" aria-hidden className={className ?? "nexa-mark"}>
      <g strokeWidth={weight} vectorEffect="non-scaling-stroke">
        {/* outer cube silhouette */}
        <path vectorEffect="non-scaling-stroke" d="M12 1 21.6 6.5V17.6L12 23 2.4 17.6V6.5Z" />
        {/* inner cube */}
        <path vectorEffect="non-scaling-stroke" d="M12 6.8 16.7 9.45V14.9L12 17.3 7.4 14.9V9.45Z" />
        <path vectorEffect="non-scaling-stroke" d="M7.4 9.45 12 12 16.7 9.45M12 12V17.3" />
        {/* corners joined through the fourth dimension */}
        <path vectorEffect="non-scaling-stroke" d="M12 1V6.8M21.6 6.5 16.7 9.45M21.6 17.6 16.7 14.9M12 23V17.3M2.4 17.6 7.4 14.9M2.4 6.5 7.4 9.45" opacity={0.85} />
      </g>
    </svg>
  );
}

export function TesseractWordmark({ size = 20 }: { size?: number }) {
  return (
    <span className="nexa-wordmark">
      <TesseractMark size={size} />
      <span>Tesseract</span>
    </span>
  );
}
