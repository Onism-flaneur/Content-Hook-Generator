import Link from 'next/link';
import { ArrowRight, Instagram, Linkedin, Youtube, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/Header';

export default function Home() {
  return (
    <div className="min-h-screen pt-16 flex flex-col">
      <Header />

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-4 py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-6 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Made for Indian Creators 🇮🇳
        </div>

        <h1 className="text-5xl md:text-7xl font-bold font-outfit bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400 mb-6 max-w-4xl leading-tight">
          Create Viral Hooks in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Seconds</span>
        </h1>

        <p className="text-lg text-slate-400 mb-10 max-w-2xl">
          Stop staring at a blank screen. Generate scroll-stopping hooks for Instagram, LinkedIn, and YouTube designed to explode your engagement.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Link href="/generator">
            <Button size="lg" variant="primary" className="w-full sm:w-auto">
              Start Generating Free <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="ghost" className="w-full sm:w-auto">
              Learn More
            </Button>
          </Link>
        </div>

        {/* Features/Social Proof */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          <Card gradient className="flex flex-col items-center">
            <div className="p-3 rounded-full bg-blue-500/20 text-blue-400 mb-4">
              <Linkedin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">LinkedIn Authority</h3>
            <p className="text-slate-400 text-sm">Professional hooks that build trust and drive conversation.</p>
          </Card>

          <Card gradient className="flex flex-col items-center">
            <div className="p-3 rounded-full bg-pink-500/20 text-pink-400 mb-4">
              <Instagram className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Instagram Reels</h3>
            <p className="text-slate-400 text-sm">Short, punchy captions that stop the scroll instantly.</p>
          </Card>

          <Card gradient className="flex flex-col items-center">
            <div className="p-3 rounded-full bg-red-500/20 text-red-400 mb-4">
              <Youtube className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">YouTube Shorts</h3>
            <p className="text-slate-400 text-sm">Click-worthy titles and intros for maximum retention.</p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-950/30 py-8">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ViralHooks. Built for Growth.</p>
        </div>
      </footer>
    </div>
  );
}
