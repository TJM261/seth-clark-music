export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#17131c] text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-bold text-xl tracking-tight text-[#c5ee58]">
            Seth Peter Clark Music
          </span>
          <p className="text-gray-400 text-sm">
            Music built between the familiar and the impossible.
          </p>
        </div>
        
        <div className="text-gray-400 text-sm flex gap-6">
          <a href="/about-me" className="hover:text-[#50d1d1] transition-colors">About</a>
          <a href="/albums" className="hover:text-[#50d1d1] transition-colors">Albums</a>
          <a href="https://sethpeterclarkmusic.com/gallery" className="hover:text-[#50d1d1] transition-colors">Gallery</a>
          <a href="/contact" className="hover:text-[#50d1d1] transition-colors">Contact Us</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center md:text-left text-gray-500 text-xs">
        &copy; {currentYear} Seth Peter Clark. All rights reserved.
      </div>
    </footer>
  );
}
