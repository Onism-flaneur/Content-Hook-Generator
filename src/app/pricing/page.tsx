import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/Header';

const PLANS = [
    {
        name: 'Free',
        price: '₹0',
        description: 'For hobbyists just starting out.',
        features: ['3 hooks per day', 'Standard styles', 'Copy to clipboard'],
        cta: 'Start Free',
        highlight: false,
        link: '/generator'
    },
    {
        name: 'Creator',
        price: '₹299',
        period: '/month',
        description: 'For growing creators posting daily.',
        features: ['Unlimited hooks', 'Advanced tones', 'Save favorites', 'Emoji optimization'],
        cta: 'Get Creator',
        highlight: true,
        link: '#'
    },
    {
        name: 'Pro',
        price: '₹499',
        period: '/month',
        description: 'For agencies and power users.',
        features: ['Everything in Creator', 'Multi-platform support', 'Viral prediction score', 'Priority support'],
        cta: 'Get Pro',
        highlight: false,
        link: '#'
    }
];

export default function PricingPage() {
    return (
        <div className="min-h-screen pt-16 bg-slate-950 flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                        Launch Offer 🎉
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-outfit">
                        Pricing that Scales with You
                    </h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Start for free, upgrade when you go viral. Localized pricing for Indian creators.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {PLANS.map((plan) => (
                        <Card
                            key={plan.name}
                            className={`relative flex flex-col ${plan.highlight ? 'border-primary/50 bg-primary/5' : 'bg-slate-900/40'}`}
                            gradient={plan.highlight}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                                    {plan.period && <span className="text-slate-500 text-sm">{plan.period}</span>}
                                </div>
                                <p className="text-slate-400 text-sm mt-3">{plan.description}</p>
                            </div>

                            <div className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature) => (
                                    <div key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Link href={plan.link} className="block mt-auto">
                                <Button
                                    variant={plan.highlight ? 'primary' : 'glass'}
                                    className="w-full"
                                >
                                    {plan.cta}
                                </Button>
                            </Link>
                        </Card>
                    ))}
                </div>

                {/* Lifetime Deal Banner */}
                <div className="mt-16 max-w-3xl mx-auto">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 p-8 text-center">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <Sparkles className="w-24 h-24 text-orange-500" />
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-2 font-outfit">Wait! Limited Lifetime Deal 🔥</h3>
                        <p className="text-slate-300 mb-6">
                            Get lifetime access to the Pro plan for a one-time payment. Launch special!
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <span className="text-3xl font-bold text-white">₹999 <span className="text-sm font-normal text-slate-500 line-through">₹4999</span></span>
                            <Button variant="primary" className="bg-orange-600 hover:bg-orange-700 shadow-orange-500/20">
                                Claim Lifetime Access
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
