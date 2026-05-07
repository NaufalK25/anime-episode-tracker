const EpisodeListTableSkeleton = () => {
  return (
    <div className='rounded-xl border border-zinc-800 overflow-hidden'>
      <div className='bg-zinc-800 h-10'></div>
      {Array(20)
        .fill(null)
        .map((_, index) => (
          <div
            className='flex gap-x-2 px-3 py-2.5 border-t border-zinc-800 animate-pulse bg-zinc-900'
            key={index}
          >
            <div className='bg-zinc-800 w-8 h-4 rounded shrink-0'></div>
            <div className='bg-zinc-800 flex-1 h-4 rounded'></div>
            <div className='bg-zinc-800 w-24 h-4 rounded shrink-0'></div>
            <div className='bg-zinc-800 w-10 h-4 rounded shrink-0'></div>
          </div>
        ))}
    </div>
  );
};

export default EpisodeListTableSkeleton;
