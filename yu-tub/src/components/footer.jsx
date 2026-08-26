import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 py-4 px-6 text-xs text-gray-500">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Chap qism: Mualliflik huquqi */}
        <div>
          <p>© {new Date().getFullYear()} YouTube Clone. Barcha huquqlar himoyalangan.</p>
        </div>

        {/* O'rta qism: Havolalar */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/" className="hover:underline">Haqida</Link>
          <Link to="/" className="hover:underline">Matbuot</Link>
          <Link to="/" className="hover:underline">Mualliflik huquqi</Link>
          <Link to="/" className="hover:underline">Bog'lanish</Link>
          <Link to="/" className="hover:underline">Shartlar va Maxfiylik</Link>
        </div>

        {/* O'ng qism: Qo'shimcha matn */}
        <div>
          <span>O'zbekiston</span>
        </div>
      </div>
    </footer>
  );
}