import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 px-4">
      <h1 className="text-7xl md:text-9xl font-bold font-[Outfit] gradient-text mb-4">404</h1>
      <p className="text-gray-400 text-lg mb-8">Page not found</p>
      <Link
        to="/"
        className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
