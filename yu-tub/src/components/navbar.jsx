import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ onToggleSidebar }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/${searchQuery}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="flex items-center justify-between px-2 sm:px-4 py-2 border-b bg-white sticky top-0 z-50">
      <div className="flex items-center gap-2 sm:gap-4">
        <button onClick={onToggleSidebar} className="p-2 hover:bg-gray-100 rounded-full">
          ☰
        </button>
        <span className="text-lg sm:text-xl font-bold tracking-tighter text-red-600">YouTube</span>
      </div>

      {/* Mobilda ixchamroq, kompyuterda kengroq form */}
      <form onSubmit={handleSubmit} className="flex items-center w-full max-w-[200px] xs:max-w-[280px] sm:max-w-xl mx-2">
        <input
          type="text"
          placeholder="Qidiruv"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm border rounded-l-full focus:outline-none focus:border-blue-500"
        />
        <button 
          type="submit" 
          className="px-3 sm:px-6 py-1.5 sm:py-2 border border-l-0 rounded-r-full bg-gray-50 hover:bg-gray-100"
        >
          🔍
        </button>
      </form>

      <div className="hidden sm:flex items-center gap-3">
        <button className="p-2 hover:bg-gray-100 rounded-full">🔔</button>
        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
          U
        </div>
      </div>
    </nav>
  );
}