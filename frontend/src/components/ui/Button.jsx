// Action button in the flat field-cartography language. Three variants: solid
// cobalt `primary`, hairline-outline `secondary`, and quiet `ghost`. Renders an
// <a> when `href` is given. No gradients, blur, glow, or lift.
const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-150 focus-visible:outline-water disabled:cursor-not-allowed disabled:opacity-50';
const SIZES = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm' };
const VARIANTS = {
  // Fixed cobalt in both themes so white text always clears WCAG AA (6.4:1).
  primary: 'bg-[#1f46e5] text-white hover:bg-[#1531b0] active:bg-[#12299a]',
  secondary:
    'border border-ink/20 text-ink hover:border-water/50 hover:bg-ink/[0.05] hover:text-water-deep',
  ghost: 'text-ink-soft hover:bg-ink/[0.06] hover:text-water-deep',
};

export default function Button({
  children, variant = 'primary', size = 'md', fullWidth = false,
  href, type = 'button', disabled = false, className = '', onClick, ...rest
}) {
  const cls = `${BASE} ${SIZES[size] ?? SIZES.md} ${VARIANTS[variant] ?? VARIANTS.primary} ${fullWidth ? 'w-full' : ''} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} onClick={disabled ? undefined : onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} disabled={disabled} className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
