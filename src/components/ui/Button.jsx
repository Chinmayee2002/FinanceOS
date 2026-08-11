import { cn } from '../../utils/cn';

const VARIANTS = {
  default: 'bg-white border-line text-ink2 hover:border-[#c9d2dd] hover:bg-[#fbfcfd]',
  primary: 'bg-navy2 border-navy2 text-white hover:bg-[#1b3050] hover:border-[#1b3050]',
  ok: 'bg-green border-green text-white hover:bg-[#187048]',
  review: 'bg-white border-[#d3b571] text-amber',
  no: 'bg-white border-[#e2b9b4] text-red',
};

export default function Button({ variant = 'default', size = 'md', className = '', children, ...rest }) {
  const sizeCls = size === 'sm' ? 'px-2.5 py-1.5 text-[11.5px]' : 'px-3.5 py-1.5 text-[12.5px]';
  return (
    <button
      className={cn('font-sans font-semibold rounded-[7px] border cursor-pointer transition-all duration-[120ms]', sizeCls, VARIANTS[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
