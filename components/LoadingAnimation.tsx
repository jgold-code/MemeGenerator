'use client'

export function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative">
        {/* Spinning circles */}
        <div className="w-24 h-24 relative">
          <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-transparent border-t-pink-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
        </div>
        
        {/* Center emoji */}
        <div className="absolute inset-0 flex items-center justify-center text-4xl animate-bounce-slow">
          🔥
        </div>
      </div>

      {/* Loading text */}
      <div className="mt-8 text-center">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-2 animate-pulse">
          Cooking memes...
        </h3>
        <p className="text-gray-400 text-sm">
          Generating viral content with AI magic ✨
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mt-6">
        <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  )
}

