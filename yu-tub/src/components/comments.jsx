import { useState } from 'react';

export const Comments = () => {
  const [comments, setComments] = useState([
    { id: 1, author: 'Ahmadov Jahongir', text: 'Ajoyib video bo’libdi, rahmat!', time: '1 soat oldin' },
    { id: 2, author: 'Amanova Madina', text: 'Juda tushunarli tushuntiribsiz.', time: '3 soat oldin' }
  ]);
  const [input, setInput] = useState('');

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newComment = {
      id: Date.now(),
      author: 'Siz',
      text: input,
      time: 'Hozirgincha'
    };

    setComments([newComment, ...comments]);
    setInput('');
  };

  return (
    <div className="mt-6 flex flex-col gap-4">
      <h3 className="font-bold text-lg">{comments.length} ta izoh</h3>

      <form onSubmit={handleAddComment} className="flex gap-3 items-start">
        <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center flex-shrink-0">
          U
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <input 
            type="text"
            placeholder="Izoh qoldiring..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full border-b border-gray-300 focus:border-black outline-none py-1 text-sm transition"
          />
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              onClick={() => setInput('')}
              className="px-3 py-1.5 text-sm font-semibold hover:bg-gray-100 rounded-full"
            >
              Bekor qilish
            </button>
            <button 
              type="submit"
              disabled={!input.trim()}
              className="px-4 py-1.5 text-sm font-semibold bg-blue-600 text-white rounded-full disabled:bg-gray-200 disabled:text-gray-400"
            >
              Izoh yozish
            </button>
          </div>
        </div>
      </form>

      <div className="flex flex-col gap-4 mt-4">
        {comments.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-400 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
              {item.author[0]}
            </div>
            <div className="flex flex-col text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">{item.author}</span>
                <span className="text-xs text-gray-500">{item.time}</span>
              </div>
              <p className="mt-1 text-gray-800">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};