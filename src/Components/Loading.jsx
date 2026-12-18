function Loading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white">
      <div className="mb-4 h-10 w-10 animate-spin rounded-full border-3 border-gray-200 border-t-[#F15A23]" />
      <span className="text-xs uppercase font-bold tracking-widest text-[#777777]">Loading...</span>
    </div>
  );
}

export default Loading;
