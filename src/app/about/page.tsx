import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/Header';

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-16 flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-4 py-20 max-w-3xl">
                <Link href="/">
                    <Button variant="ghost" size="sm" className="mb-8 pl-0">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Button>
                </Link>

                <h1 className="text-4xl font-bold font-outfit text-white mb-6">About ViralHooks</h1>
                <div className="prose prose-invert prose-lg">
                    <p className="text-slate-300">
                        ViralHooks was built with a single mission: <strong>To help Indian creators dominate the global stage.</strong>
                    </p>
                    <p className="text-slate-300">
                        We understand the struggle of creating content daily. The hardest part isn't the content itself—it's getting people to stop scrolling and pay attention. That's where the "Hook" comes in.
                    </p>
                    <p className="text-slate-300">
                        Our engine analyzes thousands of viral posts to generate hooks that trigger curiosity, emotion, and engagement. Whether you're posting on LinkedIn, Instagram, or YouTube, we've got you covered.
                    </p>
                    <h2 className="text-2xl font-bold text-white mt-8 mb-4">Why Us?</h2>
                    <ul className="list-disc pl-5 text-slate-300 space-y-2">
                        <li>Optimized for the Indian audience context.</li>
                        <li>Balances "Clickbait" with "Value".</li>
                        <li>Simple, distract-free interface.</li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
