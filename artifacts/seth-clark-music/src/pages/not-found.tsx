export default function NotFound() {
  return (
    <div className="min-h-[50vh] w-full flex items-center justify-center bg-white">
      <div className="text-center px-4">
        <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist in this standalone preview.
        </p>
        <a 
          href="/" 
          className="inline-flex items-center justify-center min-h-[50px] px-6 rounded-full bg-[#17131c] text-white font-bold tracking-wide hover:-translate-y-[3px] transition-transform duration-250"
        >
          Return Home
        </a>
      </div>
    </div>
  );
}