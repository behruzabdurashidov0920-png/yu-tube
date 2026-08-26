import { useState, useEffect } from 'react';
import { VideoCard } from './video-card';
import { fetchFromAPI } from '../utils/api';

export const Feed = ({ selectedCategory = 'New' }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchFromAPI(`search?part=snippet&q=${selectedCategory}`)
      .then((data) => {
        setVideos(data?.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Xatolik:", err);
        setLoading(false);
      });
  }, [selectedCategory]);

  if (loading) return <div className="p-8 text-center font-semibold text-gray-600">Yuklanmoqda...</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 sm:p-4">
      {videos?.map((item, index) => (
        (item.id?.videoId || item.id) && <VideoCard key={index} video={item} />
      ))}
    </div>
  );
};