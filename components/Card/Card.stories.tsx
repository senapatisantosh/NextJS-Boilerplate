import type { Meta, StoryObj } from '@storybook/nextjs';
import { fn } from 'storybook/test';
import { Card } from './Card';

const meta = {
    title: 'Example/Card',
    component: Card,
    parameters: {
        layout: 'centered',
    },
    args: {
        onClick: fn(),
    },
    argTypes: {
        variant: {
            control: 'radio',
            options: ['elevated', 'outlined', 'soft'],
        },
    },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
    args: {
        title: 'Getting started',
        description: 'A small, flexible Tailwind card you can reuse.',
    },
};

export const WithMedia: Story = {
    args: {
        title: 'Beautiful Landscapes',
        description: 'Explore stunning views from around the world.',
        mediaUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop',
        mediaAlt: 'Landscape',
    },
};

export const Outlined: Story = {
    args: {
        title: 'Outlined Card',
        description: 'Uses a subtle border without drop shadow.',
        variant: 'outlined',
    },
};

export const Soft: Story = {
    args: {
        title: 'Soft Card',
        description: 'Low-contrast background, great for dashboards.',
        variant: 'soft',
    },
};

export const Clickable: Story = {
    args: {
        title: 'Clickable Card',
        description: 'Hover to see shadow and image scale effects.',
        mediaUrl: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1200&auto=format&fit=crop',
        clickable: true,
    },
};

export const WithActions: Story = {
    args: {
        title: 'Card with Actions',
        description: 'Drop your favorite buttons/links into the actions slot.',
        actions: (
            <>
                <button
                    className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                    onClick={() => console.log('Primary action')}
                >
                    Primary
                </button>
                <button
                    className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-gray-900 hover:bg-gray-200 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none"
                    onClick={() => console.log('Secondary action')}
                >
                    Secondary
                </button>
            </>
        ),
    },
};
