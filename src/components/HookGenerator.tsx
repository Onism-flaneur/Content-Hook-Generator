"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Copy, Check, Sparkles, Loader2, Zap } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { generateHooks, Hook, Platform, Tone } from '@/lib/hook-templates';

const PLATFORMS: Platform[] = ['LinkedIn', 'Instagram', 'YouTube'];
const TONES: Tone[] = ['Curious', 'Emotional', 'Professional', 'Aggressive'];

export function HookGenerator() {
    const [topic, setTopic] = useState('');
    const [platform, setPlatform] = useState<Platform>('LinkedIn');
    const [tone, setTone] = useState<Tone>('Curious');
    const [isGenerating, setIsGenerating] = useState(false);
    const [hooks, setHooks] = useState<Hook[]>([]);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [usageCount, setUsageCount] = useState(0);
    const [showLimitModal, setShowLimitModal] = useState(false);

    // Check usage on mount
    useEffect(() => {
        const today = new Date().toDateString();
        const stored = localStorage.getItem('viral_hooks_usage');
        if (stored) {
            const { date, count } = JSON.parse(stored);
            if (date === today) {
                setUsageCount(count);
            } else {
                localStorage.setItem('viral_hooks_usage', JSON.stringify({ date: today, count: 0 }));
                setUsageCount(0);
            }
        } else {
            localStorage.setItem('viral_hooks_usage', JSON.stringify({ date: today, count: 0 }));
        }
    }, []);

    const handleGenerate = async () => {
        if (!topic.trim()) return;

        if (usageCount >= 3) {
            setShowLimitModal(true);
            return;
        }

        setIsGenerating(true);
        setHooks([]); // Clear previous

        // Simulate API delay for premium feel
        await new Promise(resolve => setTimeout(resolve, 800));

        const results = generateHooks(topic, platform, tone);
        setHooks(results);
        setIsGenerating(false);

        // Update usage
        const newCount = usageCount + 1;
        setUsageCount(newCount);
        localStorage.setItem('viral_hooks_usage', JSON.stringify({
            date: new Date().toDateString(),
            count: newCount
        }));
    };

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in">
            {/* Input Section */}
            <Card className="space-y-6 border border-primary/20 bg-slate-900/50">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">
                            What is your content about?
                        </label>
                        <textarea
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. Remote work tips, AI tools for designers, Healthy meal prep..."
                            className="w-full bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all min-h-[100px]"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Platform</label>
                            <div className="flex flex-wrap gap-2">
                                {PLATFORMS.map((p) => (
                                    <button
                                        key={p}
                                        onClick={() => setPlatform(p)}
                                        className={`px-4 py-2 rounded-lg text-sm transition-all ${platform === p
                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Tone</label>
                            <div className="flex flex-wrap gap-2">
                                {TONES.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setTone(t)}
                                        className={`px-4 py-2 rounded-lg text-sm transition-all ${tone === t
                                            ? 'bg-secondary text-white shadow-lg shadow-secondary/20'
                                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                            }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    onClick={handleGenerate}
                    disabled={!topic.trim() || isGenerating}
                    className="w-full"
                    size="lg"
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" /> Generating Viral Magic...
                        </>
                    ) : (
                        <>
                            <Sparkles className="w-5 h-5" /> Generate Hooks
                        </>
                    )}
                </Button>
            </Card>

            {/* Limit Modal */}
            {showLimitModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <Card className="max-w-md w-full p-6 text-center space-y-4 border-primary/50 bg-slate-900">
                        <div className="mx-auto w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-2">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white font-outfit">You're on fire! 🔥</h3>
                        <p className="text-slate-400">
                            You've reached your daily limit of 3 generations. Upgrade to create unlimited viral hooks.
                        </p>
                        <div className="grid gap-3 pt-2">
                            <Link href="/pricing" className="block">
                                <Button className="w-full" variant="primary">Upgrade to Pro</Button>
                            </Link>
                            <Button
                                variant="ghost"
                                className="w-full text-slate-500 hover:text-white"
                                onClick={() => setShowLimitModal(false)}
                            >
                                Maybe later
                            </Button>
                        </div>
                    </Card>
                </div>
            )}

            {/* Results Section */}
            {hooks.length > 0 && (
                <div className="space-y-4 animate-slide-up">
                    <div className="flex items-center justify-between text-white">
                        <h2 className="text-2xl font-bold font-outfit">Viral Hooks Generated</h2>
                        <span className="text-sm bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30">
                            {hooks.length} Results
                        </span>
                    </div>

                    <div className="grid gap-4">
                        {hooks.map((hook, idx) => (
                            <Card key={idx} className="group hover:border-primary/30 transition-all flex items-start gap-4 p-5">
                                <div className={`p-2 rounded-lg shrink-0 mt-1 ${hook.style === 'Curiosity' ? 'bg-blue-500/20 text-blue-400' :
                                    hook.style === 'Bold' ? 'bg-red-500/20 text-red-400' :
                                        'bg-amber-500/20 text-amber-400'
                                    }`}>
                                    <Zap className="w-4 h-4" />
                                </div>

                                <div className="flex-1">
                                    <p className="text-lg text-slate-100 font-medium leading-relaxed">
                                        {hook.text}
                                    </p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                                            {hook.style}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => copyToClipboard(hook.text, idx)}
                                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                                    title="Copy to clipboard"
                                >
                                    {copiedIndex === idx ? (
                                        <Check className="w-5 h-5 text-green-400" />
                                    ) : (
                                        <Copy className="w-5 h-5" />
                                    )}
                                </button>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
