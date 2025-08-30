'use client';
import React from 'react';
import Image from 'next/image';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    description?: string;
    mediaUrl?: string;
    mediaAlt?: string;
    variant?: 'elevated' | 'outlined' | 'soft';
    actions?: React.ReactNode;
    clickable?: boolean;
}

export const Card: React.FC<CardProps> = ({ title, description, mediaUrl, mediaAlt, variant = 'elevated', actions, clickable, className = '', ...rest }) => {
    const base = 'group rounded-xl overflow-hidden transition-shadow bg-white dark:bg-gray-900 border focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500';

    const variants: Record<NonNullable<CardProps['variant']>, string> = {
        elevated: 'border-gray-200 shadow-sm hover:shadow-md',
        outlined: 'border-gray-300 hover:border-gray-400',
        soft: 'border-transparent bg-gray-50 dark:bg-gray-800',
    };

    const clickableCls = clickable ? 'cursor-pointer hover:shadow-md' : '';

    return (
        <div className={`${base} ${variants[variant]} ${clickableCls} ${className}`} {...rest}>
            {mediaUrl && (
                <div className="relative aspect-[16/9]">
                    <Image
                        src={mediaUrl}
                        alt={mediaAlt || ''}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={clickable} // optional: prioritize if clickable/important
                    />
                </div>
            )}

            <div className="p-4 sm:p-5">
                <h3 className="text-base font-semibold text-gray-900 sm:text-lg dark:text-gray-100">{title}</h3>
                {description && <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{description}</p>}

                {actions && <div className="mt-4 flex items-center gap-2">{actions}</div>}
            </div>
        </div>
    );
};

export default Card;
