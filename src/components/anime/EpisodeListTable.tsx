import dayjs from 'dayjs';
import { EpisodeListResponse } from '../../types/episode';

const EpisodeListTable = ({
  episodeList
}: {
  episodeList: EpisodeListResponse;
}) => {
  return (
    <div className='overflow-x-auto rounded-xl border border-zinc-800'>
      <table className='table-auto w-full text-xs md:text-sm'>
        <thead>
          <tr className='bg-zinc-800 text-zinc-400 uppercase text-[10px] tracking-wider'>
            <th className='px-3 py-3 text-center font-medium'>#</th>
            <th className='px-3 py-3 text-left font-medium'>Title</th>
            <th className='px-3 py-3 text-center font-medium whitespace-nowrap'>
              Aired
            </th>
            <th className='px-3 py-3 text-center font-medium'>Score</th>
          </tr>
        </thead>
        <tbody>
          {episodeList.data?.map(episode => (
            <tr
              key={episode.mal_id}
              className={`${
                episode.filler
                  ? 'bg-amber-500/10 hover:bg-amber-500/20'
                  : episode.recap
                  ? 'bg-sky-500/10 hover:bg-sky-500/20'
                  : 'bg-zinc-900 hover:bg-zinc-800'
              } border-t border-zinc-800 transition-colors`}
            >
              <td className='px-3 py-2 text-center text-zinc-500 tabular-nums'>
                {episode.mal_id}
              </td>
              <td className='px-3 py-2 text-slate-300'>{episode.title}</td>
              <td className='px-3 py-2 text-center text-zinc-500 whitespace-nowrap'>
                {episode.aired
                  ? dayjs(episode.aired).format('DD MMM YYYY')
                  : '—'}
              </td>
              <td className='px-3 py-2 text-center text-zinc-500'>
                {episode.score || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EpisodeListTable;
