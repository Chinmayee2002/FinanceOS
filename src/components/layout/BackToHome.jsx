import { Link } from 'react-router-dom';

export default function BackToHome() {
  return (
    <Link to="/" className="text-[12px] text-blue font-semibold inline-flex items-center gap-1.5 hover:text-[#1d4f80]">
      &lsaquo; Home
    </Link>
  );
}
