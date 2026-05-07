import { useEffect, useState } from 'react';
import EpisodeListTable from './EpisodeListTable';
import EpisodeListGrid from './EpisodeListGrid';
import GridViewSVG from '../svg/GridViewSVG';
import TableViewSVG from '../svg/TableViewSVG';
import { fetchWrapper } from '../../utils/api';
import { EpisodeListResponse } from '../../types/episode';
import EpisodeListGridSkeleton from '../skeleton/EpisodeListGridSkeleton';
import EpisodeListTableSkeleton from '../skeleton/EpisodeListTableSkeleton';

const EpisodeList = ({ malId, status }: { malId: string; status: string }) => {
  const [episodeList, setEpisodeList] = useState<EpisodeListResponse | null>(
    null
  );
  const [displayMode, setDisplayMode] = useState(
    window.localStorage.getItem('displayMode') || 'grid'
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getAnimeEpisode = async () => {
      try {
        setLoading(true);
        const episodeList = (await fetchWrapper(
          `/anime/${malId}/episodes?page=${currentPage}`
        )) as EpisodeListResponse;
        const totalPage = episodeList.pagination.last_visible_page;
        setEpisodeList(episodeList);
        setTotalPage(totalPage);
      } catch (err) {
        setEpisodeList(null);
      } finally {
        setLoading(false);
      }
    };

    getAnimeEpisode();
  }, [malId, currentPage, totalPage]);

  const handleGridViewBtnClick = () => {
    window.localStorage.setItem('displayMode', 'grid');
    setDisplayMode('grid');
  };

  const handleTableViewBtnClick = () => {
    window.localStorage.setItem('displayMode', 'table');
    setDisplayMode('table');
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

  const paginationBtn =
    'px-3 py-1.5 text-xs bg-zinc-800 hover:bg-zinc-700 text-slate-300 rounded-lg transition-colors border border-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className='flex flex-col gap-y-4'>
      <div className='flex items-center justify-between flex-wrap gap-y-2'>
        <div className='flex gap-x-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1'>
          <button
            onClick={handleGridViewBtnClick}
            title='Grid View'
            className={`p-1.5 rounded-md transition-all ${
              displayMode === 'grid'
                ? 'bg-violet-600 text-white'
                : 'text-zinc-500 hover:text-slate-200'
            }`}
          >
            <GridViewSVG />
          </button>
          <button
            onClick={handleTableViewBtnClick}
            title='Table View'
            className={`p-1.5 rounded-md transition-all ${
              displayMode === 'table'
                ? 'bg-violet-600 text-white'
                : 'text-zinc-500 hover:text-slate-200'
            }`}
          >
            <TableViewSVG />
          </button>
        </div>

        {episodeList && episodeList.data?.length > 0 && (
          <div className='flex gap-x-2 items-center'>
            <button
              className={paginationBtn}
              onClick={handlePaginationFirstBtnClick}
            >
              First
            </button>
            <button
              className={paginationBtn}
              onClick={handlePaginationPrevBtnClick}
              disabled={currentPage === 1}
            >
              Prev
            </button>
            <span className='text-xs text-zinc-500 tabular-nums'>
              {currentPage}/{totalPage}
            </span>
            <button
              className={paginationBtn}
              onClick={handlePaginationNextBtnClick}
              disabled={currentPage === totalPage}
            >
              Next
            </button>
            <button
              className={paginationBtn}
              onClick={handlePaginationLastBtnClick}
            >
              Last
            </button>
          </div>
        )}
      </div>

      {episodeList && episodeList.data?.length > 0 ? (
        displayMode === 'grid' ? (
          loading ? (
            <EpisodeListGridSkeleton />
          ) : (
            <EpisodeListGrid episodeList={episodeList} />
          )
        ) : (
          displayMode === 'table' &&
          (loading ? (
            <EpisodeListTableSkeleton />
          ) : (
            <EpisodeListTable episodeList={episodeList} />
          ))
        )
      ) : status?.toLowerCase() === 'not yet aired' ? (
        <p className='text-zinc-500 text-sm'>This anime has not aired yet.</p>
      ) : (
        <p className='text-zinc-500 text-sm'>
          No episode list — this anime only has one episode.
        </p>
      )}
    </div>
  );
};

export default EpisodeList;
