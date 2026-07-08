// Base surface of the design system: a flat instrument panel — solid fill, one
// hairline edge, a tight contact shadow (see `.card` in index.css). The shell
// for every floating element over the map. The `ticks` prop is accepted for
// backward compatibility but is now a no-op (decorative corner marks retired).
export default function Card({
  children,
  padding = 16,
  as: Tag = 'div',
  ticks = false, // eslint-disable-line no-unused-vars -- retired, kept for callers
  className = '',
  style,
  ...rest
}) {
  const pad = typeof padding === 'number' ? `${padding}px` : padding;
  return (
    <Tag className={`card ${className}`} style={{ padding: pad, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
