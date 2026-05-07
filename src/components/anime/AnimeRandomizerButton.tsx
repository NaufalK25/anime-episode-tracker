import { useNavigate } from 'react-router-dom';
import { fetchWrapper } from '../../utils/api';
import { RandomAnimeResponse } from '../../types/anime';
import DiceSVG from '../svg/DiceSVG';

const AnimeRandomizerButton = () => {
  const navigate = useNavigate();

  const handleRandomBtnClick = async () => {
    const randomAnime = (await fetchWrapper(
      '/random/anime'
    )) as RandomAnimeResponse;
    navigate(`/anime/${randomAnime.data.mal_id}`);
  };

  return (
    <button
      title='Get Random Anime'
      className='p-1.5 rounded-lg text-zinc-400 hover:text-violet-400 hover:bg-zinc-800 transition-all'
      onClick={handleRandomBtnClick}
    >
      <DiceSVG />
    </button>
  );
};

export default AnimeRandomizerButton;
