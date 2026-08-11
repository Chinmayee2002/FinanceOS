// Generic styled range input. Track/thumb colors are passed in since the mockup
// uses different palettes per context (light levers vs. dark "core" sliders).
export default function RangeSlider({
  trackColor = '#dbe2ec',
  thumbColor = '#122036',
  thumbBorder = '#fff',
  className = '',
  style,
  ...rest
}) {
  return (
    <input
      type="range"
      className={`w-full ${className}`}
      style={{
        background: trackColor,
        '--slider-thumb': thumbColor,
        '--slider-thumb-border': thumbBorder,
        ...style,
      }}
      {...rest}
    />
  );
}
