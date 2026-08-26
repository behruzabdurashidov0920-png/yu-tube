import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchFromAPI } from '../utils/api';

export const RelatedVideos = ({ videoId }) => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    if (!videoId) return;

    fetchFromAPI(`search?relatedToVideoId=${videoId}&part=snippet&type=video&maxResults=15`)
      .then((data) => setVideos(data?.items || []))
      .catch((err) => console.error(err));
  }, [videoId]);

  return (
    <div className="flex flex-col gap-4 w-full lg:w-[350px] xl:w-[400px]">
      <h3 className="font-bold text-md hidden lg:block">Tavsiya etilgan videolar</h3>
      
      {videos.map((item, idx) => {
        const snippet = item?.snippet;
        if (!snippet) return null;

        return (
          <Link 
            to={`/video/${item.id?.videoId || item.id}`} 
            key={idx} 
            className="flex gap-2 group hover:bg-gray-100 p-1.5 rounded-xl transition"
          >
            {/* Thumbnail */}
            <div className="relative w-40 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
              <img 
                src={snippet?.thumbnails?.medium?.url} 
                alt={snippet?.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />
            </div>

            {/* Video ma'lumotlari */}
            <div className="flex flex-col justify-between py-0.5 text-xs">
              <div>
                <h4 className="font-semibold text-gray-900 line-clamp-2 leading-tight">
                  {snippet?.title}
                </h4>
                <p className="text-gray-500 mt-1 hover:text-black">
                  {snippet?.channelTitle}
                </p>
              </div>
              <span className="text-gray-400 text-[11px]">
                {new Date(snippet?.publishedAt).toLocaleDateString()}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};