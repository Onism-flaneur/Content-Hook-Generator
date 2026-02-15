import { Header } from '@/components/Header';
import { HookGenerator } from '@/components/HookGenerator';

export default function GeneratorPage() {
    return (
        <div className="min-h-screen pt-16 bg-slate-950">
            <Header />
            <main className="container mx-auto px-4 py-12">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white mb-4 font-outfit">Viral Hook Generator</h1>
                    <p className="text-slate-400">Choose your style, enter your topic, and go viral.</p>
                </div>

                <HookGenerator />
            </main>
        </div>
    );
}
