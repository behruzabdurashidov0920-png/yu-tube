import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchFromAPI } from '../utils/api';
import { LikeButton } from '../components/like-button';
import { Comments } from '../components/comments';
import { RelatedVideos } from '../components/related-videos';

export const VideoDetail = () => {
  const { id } = useParams();
  const [videoDetail, setVideoDetail] = useState(null);

  useEffect(() => {
    fetchFromAPI(`videos?part=snippet,statistics&id=${id}`)
      .then((data) => setVideoDetail(data?.items?.[0]))
      .catch((err) => console.error(err));
  }, [id]);

  const snippet = videoDetail?.snippet;
  const stats = videoDetail?.statistics;

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 max-w-[1600px] mx-auto">
      {/* Chap taraf: Video player, title, like, izohlar */}
      <div className="flex-1 min-w-0">
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
          <iframe 
            src={`https://www.youtube.com/embed/${id}?autoplay=1`}
            title="Video player"
            className="w-full h-full"
            allowFullScreen
          />
        </div>

        <h1 className="text-xl font-bold mt-4 line-clamp-2">
          {snippet?.title || 'Yuklanmoqda...'}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-3 pb-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-600 text-white font-bold flex items-center justify-center">
              {snippet?.channelTitle?.[0] || 'Y'}
            </div>
            <div>
              <h4 className="font-semibold text-sm">{snippet?.channelTitle || 'Kanal nomi'}</h4>
              <p className="text-xs text-gray-500">Obunachilar ko'p</p>
            </div>
            <button className="ml-4 bg-black text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800">
              Obuna bo'lish
            </button>
          </div>

          <LikeButton initialLikes={parseInt(stats?.likeCount || 0)} />
        </div>

        <Comments videoId={id} />
      </div>

      {/* O'ng taraf: Tavsiya etilgan videolar */}
      <RelatedVideos videoId={id} />
    </div>
  );
};