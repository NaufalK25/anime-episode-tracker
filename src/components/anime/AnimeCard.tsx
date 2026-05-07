import { Link } from 'react-router-dom';
import { Anime } from '../../types/anime';

const AnimeCard = ({ anime }: { anime: Anime }) => {
  return (
    <Link
      to={`/anime/${anime.mal_id}`}
      className='group flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-violet-600/60 transition-all duration-200 hover:shadow-lg hover:shadow-violet-900/20'
    >
      <div className='relative overflow-hidden aspect-[3/4]'>
        <img
          src={anime.images.jpg.image_url}
          alt={anime.title}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
        />
      </div>
      <div className='p-3'>
        <p className='text-slate-300 text-sm font-medium leading-tight line-clamp-2 group-hover:text-violet-300 transition-colors'>
          {anime.title}
        </p>
      </div>
    </Link>
  );
};

export default AnimeCard;
