import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Error = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex flex-col gap-y-5 justify-center items-center flex-1 text-center px-4'>
        <p className='text-7xl'>🦗</p>
        <h1 className='text-4xl font-bold text-slate-100'>Nothing here</h1>
        <p className='text-slate-500 max-w-xs text-sm'>
          The anime you're looking for doesn't exist or couldn't be found.
        </p>
        <Link
          to='/'
          className='mt-3 px-6 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors text-sm font-medium'
        >
          &larr; Back to search
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default Error;
