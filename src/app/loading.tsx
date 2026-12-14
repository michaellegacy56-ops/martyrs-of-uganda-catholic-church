
export default function Loading() {
  return (
    <main className="fixed inset-0 z-[99999] flex min-h-screen flex-col items-center justify-center bg-[#101820] text-white">
      {/* Animated church emblem */}
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full border border-amber-400/30" />
        <div className="absolute inset-1 animate-pulse rounded-full border border-amber-400/60" />
        <span className="text-5xl text-amber-400">✝</span>
      </div>

      {/* Church identity */}
      <h1 className="text-center text-xl font-semibold tracking-wide sm:text-2xl">
        Martyrs' of Uganda
      </h1>

      <p className="mt-2 text-sm uppercase tracking-[0.25em] text-amber-400">
        Catholic Church
      </p>

      {/* Loading animation */}
      <div className="mt-10 h-1 w-40 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-amber-400" />
      </div>

      <p className="mt-4 text-xs text-white/50">
        Preparing your experience...
      </p>
    </main>
  )
}
