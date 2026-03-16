'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login - in production this would use Supabase
    setTimeout(() => {
      setIsLoading(false);
      router.push('/profile');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-4 pt-6 pb-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#666666] hover:text-[#000000] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col px-6 pb-8">
        <div className="flex-1 flex flex-col justify-center">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold mb-2">
              Design<span className="text-[#0066FF]">Vibe</span>
            </h1>
            <p className="text-[#888888]">Sign in to sync your saved articles</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#666666] mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-[#F5F5F5] border-0 rounded-lg text-[#000000] placeholder-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0066FF] transition-shadow"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#666666] mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-[#F5F5F5] border-0 rounded-lg text-[#000000] placeholder-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0066FF] transition-shadow"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#0066FF] text-white font-medium rounded-lg hover:bg-[#0052CC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-[#888888] mt-6">
            Don&apos;t have an account?{' '}
            <button className="text-[#0066FF] font-medium hover:underline">
              Sign Up
            </button>
          </p>
        </div>

        {/* Demo Note */}
        <div className="text-center p-4 bg-[#E6F0FF] rounded-lg">
          <p className="text-sm text-[#0066FF]">
            Demo mode: Click &quot;Sign In&quot; to continue as guest
          </p>
        </div>
      </main>
    </div>
  );
}
