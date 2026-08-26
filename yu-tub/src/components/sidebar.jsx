import { useNavigate } from 'react-router-dom';

export default function Sidebar({ isOpen, selectedCategory, setSelectedCategory, onClose }) {
  const navigate = useNavigate();

  const mainNav = [
    { id: 'home', title: 'Bosh sahifa', query: 'New', icon: '🏠' },
    { id: 'shorts', title: 'Shorts', query: 'Shorts', icon: '⚡' },
    { id: 'subs', title: 'Obunalar', query: 'Subscriptions', icon: '📺' }
  ];

  const secondaryNav = [
    { id: 'coding', title: 'Dasturlash', query: 'Coding', icon: '💻' },
    { id: 'music', title: 'Musiqa', query: 'Music', icon: '🎵' },
    { id: 'gaming', title: 'O\'yinlar', query: 'Gaming', icon: '🎮' },
    { id: 'sports', title: 'Sport', query: 'Sports', icon: '⚽' },
    { id: 'news', title: 'Yangiliklar', query: 'News', icon: '📰' }
  ];

  const handleCategoryClick = (query) => {
    if (setSelectedCategory) setSelectedCategory(query);
    navigate('/');
    if (window.innerWidth < 768 && onClose) {
      onClose(); // Telefonda kategoriya bosilsa sidebar avtomatik yopiladi
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Telefonda orqa fonni qorong'i qilish (Backdrop) */}
      <div 
        onClick={onClose} 
        className="md:hidden fixed inset-0 bg-black/50 z-40" 
      />

      {/* Sidebar kontenti */}
      <aside className="fixed md:relative z-50 left-0 top-0 md:top-0 w-64 border-r border-gray-200 h-full md:h-[calc(100vh-56px)] overflow-y-auto p-3 flex flex-col gap-2 shrink-0 bg-white shadow-2xl md:shadow-none">
        
        {/* Telefonda tepadagi yopish tugmasi va logo */}
        <div className="flex md:hidden items-center gap-4 mb-2 pb-2 border-b">
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-lg font-bold">
            ✕
          </button>
          <span className="text-lg font-bold text-red-600">YouTube</span>
        </div>

        <div className="flex flex-col gap-1 pb-3 border-b border-gray-200">
          {mainNav.map((item) => (
            <button
              key={item.id}
              onClick={() => handleCategoryClick(item.query)}
              className={`flex items-center gap-6 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                selectedCategory === item.query ? 'bg-gray-100 font-semibold text-red-600' : 'hover:bg-gray-100'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1 pt-2">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Kategoriyalar
          </h3>
          {secondaryNav.map((item) => (
            <button
              key={item.id}
              onClick={() => handleCategoryClick(item.query)}
              className={`flex items-center gap-6 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                selectedCategory === item.query ? 'bg-gray-100 font-semibold text-red-600' : 'hover:bg-gray-100'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}