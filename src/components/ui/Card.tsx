import { HTMLAttributes, ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    gradient?: boolean;
}

export function Card({ className, children, gradient = false, ...props }: CardProps) {
    return (
        <div
            className={cn(
                'glass-panel rounded-2xl p-6 transition-all duration-300',
                gradient && 'bg-gradient-to-br from-white/10 to-white/5',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
