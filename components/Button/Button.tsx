'use client';
import React from 'react';

export interface ButtonProps {
    primary?: boolean;
    backgroundColor?: string;
    size?: 'small' | 'medium' | 'large';
    label: string;
    onClick?: () => void;
}

export const Button = ({ primary = false, size = 'medium', backgroundColor, label, ...props }: ButtonProps) => {
    const base = 'font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors';

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
        small: 'px-3 py-1 text-sm',
        medium: 'px-4 py-2 text-base',
        large: 'px-5 py-3 text-lg',
    };

    const variants = primary ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500' : 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-400';

    return (
        <button type="button" className={`${base} ${sizes[size]} ${variants}`} style={{ backgroundColor }} {...props}>
            {label}
        </button>
    );
};
