export type Platform = 'LinkedIn' | 'Instagram' | 'YouTube';
export type Tone = 'Curious' | 'Emotional' | 'Professional' | 'Aggressive';
export type HookStyle = 'Curiosity' | 'Bold' | 'Emotional';

export interface Hook {
    text: string;
    style: HookStyle;
}

const templates: Record<Platform, Record<HookStyle, string[]>> = {
    LinkedIn: {
        Curiosity: [
            "I tested {topic} for 30 days. Here's what happened:",
            "The {topic} secret nobody talks about...",
            "What if everything you knew about {topic} was wrong?",
            "Why is everyone ignoring {topic}?",
        ],
        Bold: [
            "Stop doing {topic} like a beginner.",
            "{topic} is dead. Do this instead.",
            "Unpopular opinion: {topic} is overrated.",
            "The uncomfortable truth about {topic}.",
        ],
        Emotional: [
            "I failed at {topic} for years until I realized this...",
            "Does {topic} keep you up at night?",
            "I almost quit {topic}. Here's why I didn't.",
            "The hardest lesson I learned about {topic}.",
        ]
    },
    Instagram: {
        Curiosity: [
            "Wait for it... 🤯 #{topic}",
            "You won't believe this {topic} hack 👇",
            "Secret to {topic} revealed! 🤫",
            "POV: You master {topic}",
        ],
        Bold: [
            "Stop scrolling if you care about {topic}!",
            "Don't make this {topic} mistake ❌",
            "{topic} tips only 1% know.",
            "This changes everything about {topic}.",
        ],
        Emotional: [
            "Reads like a love letter to {topic} ❤️",
            "This is why {topic} is so important...",
            "Ever accept that {topic} is hard? 🥺",
            "If you're struggling with {topic}, watch this.",
        ]
    },
    YouTube: {
        Curiosity: [
            "I tried {topic} so you don't have to.",
            "The {topic} Experiment Gone WRONG?",
            "Is {topic} actually worth it?",
            "What they don't tell you about {topic}.",
        ],
        Bold: [
            "The END of {topic}?",
            "Why {topic} is a SCAM (explained).",
            "How to Master {topic} in 10 Minutes.",
            "Stop wasting time on {topic}.",
        ],
        Emotional: [
            "My honest journey with {topic}...",
            "Why I quit {topic} (and came back).",
            "The dark side of {topic}.",
            "This saved my career in {topic}.",
        ]
    }
};

export function generateHooks(topic: string, platform: Platform, tone: Tone): Hook[] {
    const platformTemplates = templates[platform];
    const hooks: Hook[] = [];

    // Helper to replace placeholders and adjust tone slightly (mock logic for tone)
    const processTemplate = (template: string, style: HookStyle) => {
        let text = template.replace(/{topic}/g, topic);

        // Aggressive tone modifier (simple mock)
        if (tone === 'Aggressive' && style === 'Bold') {
            text = text.toUpperCase();
        }

        // Professional tone modifier
        if (tone === 'Professional') {
            text = text.replace('wrong', 'incorrect').replace('dead', 'obsolete').replace('SCAM', 'Ineffective');
        }

        return { text, style };
    };

    // Generate 10 hooks: 3 Curiosity, 3 Bold, 4 Emotional
    // Randomly select templates to avoid repetition if called multiple times (simple implementation for now select first ones)
    // For better variety, we can shuffle or rotate.

    // Get all templates
    const curiosityHooks = platformTemplates.Curiosity.slice(0, 4).map(t => processTemplate(t, 'Curiosity'));
    const boldHooks = platformTemplates.Bold.slice(0, 3).map(t => processTemplate(t, 'Bold'));
    const emotionalHooks = platformTemplates.Emotional.slice(0, 3).map(t => processTemplate(t, 'Emotional'));

    return [...curiosityHooks, ...boldHooks, ...emotionalHooks];
}
