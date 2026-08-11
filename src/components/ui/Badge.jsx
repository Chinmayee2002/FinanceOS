const TONES = {
  green: 'bg-greenbg text-green',
  amber: 'bg-amberbg text-amber',
  red: 'bg-redbg text-red',
  blue: 'bg-bluebg text-blue',
  gray: 'bg-line2 text-mut',
};

export default function Badge({ tone = 'gray', className = '', children, dot = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current inline-block" />}
      {children}
    </span>
  );
}
