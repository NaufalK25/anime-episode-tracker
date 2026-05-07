import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchSVG from '../components/svg/SearchSVG';
import { fetchWrapper } from '../utils/api';
import AnimeCard from '../components/anime/AnimeCard';
import AnimeCardSkeleton from '../components/skeleton/AnimeCardSkeleton';
import { AnimeSearchResponse } from '../types/anime';
import AnimeRandomizerButton from '../components/anime/AnimeRandomizerButton';

const Home = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [animeSearch, setAnimeSearch] = useState<AnimeSearchResponse | null>(
    null
  );
  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getAnimeSearch = async () => {
      try {
        if (keyword.length > 0) {
          setLoading(true);
          const animeSearch = (await fetchWrapper(
            `/anime?q=${keyword}&page=${currentPage}&limit=16&sfw`
          )) as AnimeSearchResponse;
          setAnimeSearch(animeSearch);
          setTotalPage(animeSearch.pagination.last_visible_page);
          navigate(`?q=${keyword}`);
        }
      } catch (err) {
        setAnimeSearch(null);
      } finally {
        setLoading(false);
      }
    };

    getAnimeSearch();
  }, [searchParams, keyword, currentPage, totalPage]);

  const handleInputEnterKeyPress = async (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const key = event.key;
    const keyword = event.currentTarget.value.trim();

    if (keyword && keyword.length > 0 && key === 'Enter') {
      setKeyword(keyword);
      setCurrentPage(1);
    }
  };

  const handleSearchBtnClick = async (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const parent = event.currentTarget.parentElement as HTMLDivElement;
    const input = parent?.firstChild as HTMLInputElement;
    const keyword = input.value.trim();

    if (keyword && keyword.length > 0) {
      setKeyword(keyword);
      setCurrentPage(1);
    }
  };

  const handlePaginationFirstBtnClick = () => {
    setCurrentPage(1);
  };

  const handlePaginationPrevBtnClick = () => {
    setCurrentPage(prevState => +prevState - 1);
  };

  const handlePaginationNextBtnClick = () => {
    setCurrentPage(prevState => +prevState + 1);
  };

  const handlePaginationLastBtnClick = () => {
    setCurrentPage(totalPage);
  };

  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex justify-center items-center flex-col gap-y-8 p-4 md:p-8 flex-1'>
        <div className='flex flex-col items-center gap-y-3 w-full max-w-xl'>
          <p className='text-xs text-zinc-500 uppercase tracking-widest font-medium'>
            Find Your Next Watch
          </p>
          <div className='flex gap-x-1 items-center w-full bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2.5 focus-within:border-violet-600/60 transition-colors shadow-md'>
            <input
              className='outline-none bg-transparent flex-1 text-slate-200 placeholder-zinc-600 text-sm min-w-0'
              type='text'
              placeholder='Search anime...'
              onKeyDown={event => handleInputEnterKeyPress(event)}
            />
            <button
              title='Search'
              className='text-zinc-400 hover:text-violet-400 transition-colors shrink-0'
              onClick={event => handleSearchBtnClick(event)}
            >
              <SearchSVG />
            </button>
            <AnimeRandomizerButton />
          </div>
        </div>

        {loading ? (
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-7xl'>
            {Array(8)
              .fill(null)
              .map((_, index) => (
                <AnimeCardSkeleton key={index} />
              ))}
          </div>
        ) : animeSearch && animeSearch.data?.length > 0 ? (
          <>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-7xl'>
              {animeSearch.data.map(anime => (
                <AnimeCard
                  key={anime.mal_id}
                  anime={anime}
                />
              ))}
            </div>

            <div className='flex gap-x-2 pb-4 items-center'>
              <button
                className='px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-slate-300 rounded-lg transition-colors border border-zinc-700'
                onClick={handlePaginationFirstBtnClick}
              >
                First
              </button>
              <button
                className='px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-slate-300 rounded-lg transition-colors border border-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed'
                onClick={handlePaginationPrevBtnClick}
                disabled={currentPage === 1}
              >
                Prev
              </button>
              <span className='px-4 py-2 text-sm text-zinc-500 border border-zinc-800 rounded-lg tabular-nums'>
                {currentPage} / {totalPage}
              </span>
              <button
                className='px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-slate-300 rounded-lg transition-colors border border-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed'
                onClick={handlePaginationNextBtnClick}
                disabled={currentPage === totalPage}
              >
                Next
              </button>
              <button
                className='px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-slate-300 rounded-lg transition-colors border border-zinc-700'
                onClick={handlePaginationLastBtnClick}
              >
                Last
              </button>
            </div>
          </>
        ) : keyword && animeSearch && animeSearch.data?.length === 0 ? (
          <p className='text-zinc-500 text-sm text-center'>
            No results for{' '}
            <span className='text-violet-400'>"{keyword}"</span>
          </p>
        ) : (
          <div className='flex flex-col items-center gap-y-2 text-zinc-600 mt-4'>
            <p className='text-base'>Search for an anime above</p>
            <p className='text-sm'>Or click the dice icon for a random pick</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Home;
