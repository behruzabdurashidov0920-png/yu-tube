import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchFromAPI } from '../utils/api';

export const SearchFeed = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { searchTerm } = useParams();

  useEffect(() => {
    setLoading(true);
    fetchFromAPI(`search?part=snippet&q=${searchTerm}&type=video`)
      .then((data) => {
        setVideos(data?.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [searchTerm]);

  if (loading) return <div className="p-6 font-bold text-gray-700">Yuklanmoqda...</div>;

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h2 className="text-xl font-bold mb-6">
        <span className="text-red-600">"{searchTerm}"</span> bo'yicha qidiruv natijalari
      </h2>

      {videos.length === 0 ? (
        <p className="text-gray-500">Hech narsa topilmadi.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {videos.map((item, idx) => {
            const videoId = item?.id?.videoId || item?.id;
            const snippet = item?.snippet;

            if (!videoId || !snippet) return null;

            return (
              <Link 
                key={idx} 
                to={`/watch/${videoId}`}
                className="flex flex-col gap-2 group cursor-pointer"
              >
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-200">
                  <img 
                    src={snippet?.thumbnails?.medium?.url || snippet?.thumbnails?.high?.url} 
                    alt={snippet?.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-sm line-clamp-2">{snippet?.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{snippet?.channelTitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};