import { useEffect, useState } from 'react';
import { fetchWrapper } from '../../utils/api';
import EpisodeList from './EpisodeList';
import { Link, useParams } from 'react-router-dom';
import { AnimeFull, AnimeFullResponse } from '../../types/anime';
import AnimeRandomizerButton from './AnimeRandomizerButton';

const INFO_FIELDS = [
  ['Type', (a: AnimeFull) => a.type],
  ['Source', (a: AnimeFull) => a.source],
  ['Episodes', (a: AnimeFull) => a.episodes],
  ['Status', (a: AnimeFull) => a.status],
  ['Rating', (a: AnimeFull) => a.rating],
  ['Score', (a: AnimeFull) => a.score],
  ['Season', (a: AnimeFull) => a.season],
  ['Year', (a: AnimeFull) => a.year],
  ['Studios', (a: AnimeFull) => a.studios?.map(s => s.name).join(', ')],
  ['Genres', (a: AnimeFull) => a.genres?.map(g => g.name).join(', ')],
  ['Themes', (a: AnimeFull) => a.themes?.map(t => t.name).join(', ')],
  [
    'Demographics',
    (a: AnimeFull) => a.demographics?.map(d => d.name).join(', ')
  ]
] as const;

const AnimeDetail = () => {
  const params = useParams();
  const [animeDetail, setAnimeDetail] = useState<AnimeFull | null>(null);
  const [loading, setLoading] = useState(false);
  const malId = params.malId || '0';

  useEffect(() => {
    const getAnimeDetail = async () => {
      try {
        setLoading(true);
        const animeDetail = (await fetchWrapper(
          `/anime/${malId}/full`
        )) as AnimeFullResponse;
        setAnimeDetail(animeDetail.data);
      } catch (err) {
        setAnimeDetail(null);
      } finally {
        setLoading(false);
      }
    };

    getAnimeDetail();
  }, [params]);

  return (
    <main className='flex flex-col gap-y-6 p-4 md:p-8 max-w-7xl mx-auto w-full'>
      <div className='flex items-center justify-between'>
        <Link
          to='/'
          className='text-sm text-zinc-500 hover:text-violet-400 transition-colors flex items-center gap-x-1'
        >
          &larr; Back
        </Link>
        <AnimeRandomizerButton />
      </div>

      <div className='flex flex-col md:flex-row gap-6'>
        {/* Left sidebar */}
        <div className='flex flex-col gap-y-4 md:w-56 shrink-0'>
          {loading ? (
            <div className='bg-zinc-800 animate-pulse rounded-xl w-full aspect-[3/4]'></div>
          ) : (
            <img
              src={animeDetail?.images?.jpg?.image_url}
              alt={animeDetail?.title}
              className='w-full rounded-xl object-cover shadow-2xl shadow-black/40'
            />
          )}

          <div className='bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col gap-y-3'>
            {INFO_FIELDS.map(([label, getValue]) => (
              <div
                className='flex flex-col gap-y-0.5'
                key={label}
              >
                <p className='text-[10px] text-zinc-500 uppercase tracking-wider font-medium'>
                  {label}
                </p>
                <p className='text-slate-300 text-sm capitalize'>
                  {(animeDetail ? getValue(animeDetail) : null) || '—'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className='flex flex-col gap-y-5 flex-1 min-w-0'>
          <h1 className='text-2xl md:text-3xl font-bold text-slate-100 leading-tight'>
            {animeDetail?.title || (
              <span className='inline-block bg-zinc-800 animate-pulse rounded h-8 w-64'></span>
            )}
          </h1>

          {animeDetail?.synopsis && (
            <div className='bg-zinc-900 border border-zinc-800 rounded-xl p-4'>
              <p className='text-[10px] text-zinc-500 uppercase tracking-wider font-medium mb-2'>
                Synopsis
              </p>
              <p className='text-slate-400 text-sm leading-relaxed'>
                {animeDetail.synopsis}
              </p>
            </div>
          )}

          {animeDetail?.relations && animeDetail.relations.length > 0 && (
            <div className='bg-zinc-900 border border-zinc-800 rounded-xl p-4'>
              <p className='text-[10px] text-zinc-500 uppercase tracking-wider font-medium mb-3'>
                Related
              </p>
              <div className='flex flex-col gap-y-1.5'>
                {animeDetail.relations.map(relation =>
                  relation.entry
                    .filter(entry => entry.type === 'anime')
                    .map(entry => (
                      <Link
                        to={`/anime/${entry.mal_id}`}
                        className='text-sm hover:underline'
                        key={entry.mal_id}
                      >
                        <span className='text-zinc-500'>{relation.relation}: </span>
                        <span className='text-violet-400 hover:text-violet-300 transition-colors'>
                          {entry.name}
                        </span>
                      </Link>
                    ))
                )}
              </div>
            </div>
          )}

          <div className='flex items-center gap-x-4'>
            <p className='text-[10px] text-zinc-500 uppercase tracking-wider font-medium'>
              Episodes
            </p>
            <div className='flex gap-x-3 items-center'>
              <div className='flex gap-x-1.5 items-center'>
                <div className='bg-zinc-600 w-3 h-3 rounded-sm'></div>
                <p className='text-xs text-zinc-400'>Canon</p>
              </div>
              <div className='flex gap-x-1.5 items-center'>
                <div className='bg-amber-500 w-3 h-3 rounded-sm'></div>
                <p className='text-xs text-zinc-400'>Filler</p>
              </div>
              <div className='flex gap-x-1.5 items-center'>
                <div className='bg-sky-500 w-3 h-3 rounded-sm'></div>
                <p className='text-xs text-zinc-400'>Recap</p>
              </div>
            </div>
          </div>

          <EpisodeList
            malId={malId}
            status={animeDetail?.status || ''}
          />
        </div>
      </div>
    </main>
  );
};

export default AnimeDetail;
