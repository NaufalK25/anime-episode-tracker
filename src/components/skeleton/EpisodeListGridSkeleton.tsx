const EpisodeListGridSkeleton = () => {
  return (
    <div className='grid grid-cols-8 md:grid-cols-20 gap-1.5'>
      {Array(100)
        .fill(null)
        .map((_, index) => (
          <div
            className='bg-zinc-800 animate-pulse rounded-md aspect-square'
            key={index}
          ></div>
        ))}
    </div>
  );
};

export default EpisodeListGridSkeleton;
