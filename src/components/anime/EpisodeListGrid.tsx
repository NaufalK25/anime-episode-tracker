import { EpisodeListResponse } from '../../types/episode';

const EpisodeListGrid = ({
  episodeList
}: {
  episodeList: EpisodeListResponse;
}) => {
  return (
    <div className='grid grid-cols-8 md:grid-cols-20 gap-1.5'>
      {episodeList.data?.map(episode => (
        <div
          key={episode.mal_id}
          title={episode.title}
          className={`${
            episode.filler
              ? 'bg-amber-500 border-amber-600 text-amber-950'
              : episode.recap
              ? 'bg-sky-600 border-sky-700 text-sky-100'
              : 'bg-zinc-700 border-zinc-600 text-zinc-300'
          } flex items-center justify-center aspect-square rounded-md border text-xs font-medium cursor-default hover:opacity-80 transition-opacity`}
        >
          {episode.mal_id}
        </div>
      ))}
    </div>
  );
};

export default EpisodeListGrid;
