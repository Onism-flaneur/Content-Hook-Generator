import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from './ui/Button';

export function Header() {
    return (
        <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold font-outfit text-white">
                    <div className="p-1.5 rounded-lg bg-gradient-to-tr from-primary to-secondary">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    ViralHooks
                </Link>

                <nav className="flex items-center gap-6">
                    <Link href="/about" className="text-sm text-slate-300 hover:text-white transition-colors">
                        About Us
                    </Link>
                    <Link href="/pricing" className="text-sm text-slate-300 hover:text-white transition-colors">
                        Pricing
                    </Link>
                    <Link href="/login" className="text-sm text-slate-300 hover:text-white transition-colors">
                        Login
                    </Link>
                    <Link href="/generator">
                        <Button size="sm" variant="glass">
                            Launch App
                        </Button>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
