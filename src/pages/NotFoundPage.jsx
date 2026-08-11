import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="px-[30px] py-[60px] max-w-[1440px] mx-auto text-center">
      <h1 className="text-[25px] font-semibold">Page not found</h1>
      <p className="text-mut mt-2">
        <Link to="/" className="text-blue font-semibold">
          Return home
        </Link>
      </p>
    </div>
  );
}
