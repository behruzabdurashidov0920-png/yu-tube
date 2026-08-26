import { useState, useEffect } from 'react';
import { fetchFromAPI } from '../../utils/api';
import { VideoCard } from '../video-card';

export const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFromAPI('search?part=snippet&q=New')
      .then((data) => {
        setVideos(data?.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Xatolik:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 text-center font-semibold">Yuklanmoqda...</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {videos?.map((item, index) => (
        item.id?.videoId && <VideoCard key={index} video={item} />
      ))}
    </div>
  );
};