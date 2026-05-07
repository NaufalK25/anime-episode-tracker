import { Link } from 'react-router-dom';
import LogoSVG from './svg/LogoSVG';

const Header = ({}: {}) => {
  return (
    <nav className='px-6 py-4 bg-zinc-900 border-b border-zinc-800 flex w-full items-center sticky top-0 z-50 shadow-xl shadow-black/20'>
      <Link
        to='/'
        className='flex items-center gap-x-2.5 group'
      >
        <LogoSVG />
        <span className='text-lg font-bold text-violet-400 group-hover:text-violet-300 transition-colors tracking-wide'>
          AniTrack
        </span>
      </Link>
    </nav>
  );
};

export default Header;
