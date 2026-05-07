const AnimeCardSkeleton = () => {
  return (
    <div className='flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden animate-pulse'>
      <div className='aspect-[3/4] bg-zinc-800'></div>
      <div className='p-3 space-y-2'>
        <div className='h-3 bg-zinc-800 rounded w-full'></div>
        <div className='h-3 bg-zinc-800 rounded w-3/4'></div>
      </div>
    </div>
  );
};

export default AnimeCardSkeleton;
