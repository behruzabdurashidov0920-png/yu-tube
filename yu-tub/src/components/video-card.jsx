import { Link } from 'react-router-dom';

export const VideoCard = ({ video }) => {
  // RapidAPI-dan keladigan to'g'ri ID va snippet ma'lumotlarini olish
  const videoId = typeof video?.id === 'object' ? video?.id?.videoId : video?.id;
  const snippet = video?.snippet;

  if (!videoId) return null;

  return (
    <Link to={`/watch/${videoId}`} className="flex flex-col gap-3 cursor-pointer group w-full">
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
        <img 
          src={snippet?.thumbnails?.high?.url || snippet?.thumbnails?.medium?.url || snippet?.thumbnails?.default?.url} 
          alt={snippet?.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
        />
      </div>

      <div className="flex gap-3">
        {/* Kanal doirasi (bosh harf bilan) */}
        <div className="w-9 h-9 rounded-full bg-red-600 text-white font-bold flex items-center justify-center flex-shrink-0 text-sm">
          {snippet?.channelTitle?.[0] || 'Y'}
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="font-semibold text-sm line-clamp-2 leading-snug text-gray-900">
            {snippet?.title}
          </h3>
          <p className="text-xs text-gray-600 mt-1 truncate">
            {snippet?.channelTitle}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {snippet?.publishedAt ? new Date(snippet.publishedAt).toLocaleDateString() : ''}
          </p>
        </div>
      </div>
    </Link>
  );
};