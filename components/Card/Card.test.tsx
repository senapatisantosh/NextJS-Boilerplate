import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Card } from './Card';

describe('<Card />', () => {
    const title = 'My Card';
    const description = 'This is a description';

    it('renders the title as a heading', () => {
        //Arrange & Act
        render(<Card title={title} />);

        //Assert
        expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });

    it('renders the description when provided', () => {
        //Arrange & Act
        render(<Card title={title} description={description} />);

        //Assert
        expect(screen.getByText(description)).toBeInTheDocument();
    });

    it('does not render description block when not provided', () => {
        //Arrange & Act
        render(<Card title={title} />);

        //Assert
        expect(screen.queryByText(description)).not.toBeInTheDocument();
    });

    it('renders media image when mediaUrl is given, with alt text', () => {
        //Arrange
        const mediaUrl = 'https://example.com/image.jpg';
        const mediaAlt = 'Preview image';

        //Act
        render(<Card title={title} mediaUrl={mediaUrl} mediaAlt={mediaAlt} />);
        const img = screen.getByAltText(mediaAlt);

        //Assert
        expect(img).toBeInTheDocument();
        const src = (img as HTMLImageElement).getAttribute('src')!;
        const parsed = new URL(src, 'http://localhost');
        expect(decodeURIComponent(parsed.searchParams.get('url')!)).toBe(mediaUrl);
    });

    it('applies default "elevated" variant classes', () => {
        //Arrange & Act
        render(<Card title={title} />);
        const card = screen.getByRole('heading', { name: title }).closest('div')!.parentElement!;

        //Assert
        expect(card).toHaveClass('border-gray-200', 'shadow-sm');
        expect(card.className).toMatch(/hover:shadow-md/);
    });

    it('applies "outlined" variant classes', () => {
        //Arrange & Act
        render(<Card title={title} variant="outlined" />);
        const card = screen.getByRole('heading', { name: title }).closest('div')!.parentElement!;

        //Assert
        expect(card).toHaveClass('border-gray-300');
        expect(card.className).toMatch(/hover:border-gray-400/);
        expect(card).not.toHaveClass('shadow-sm');
    });

    it('applies "soft" variant classes', () => {
        //Arrange & Act
        render(<Card title={title} variant="soft" />);
        const card = screen.getByRole('heading', { name: title }).closest('div')!.parentElement!;

        //Assert
        expect(card).toHaveClass('border-transparent');
        expect(card).toHaveClass('bg-gray-50');
    });

    it('adds clickable styling when clickable=true', () => {
        //Arrange & Act
        render(<Card title={title} clickable />);
        const card = screen.getByRole('heading', { name: title }).closest('div')!.parentElement!;

        //Assert
        expect(card).toHaveClass('cursor-pointer');
    });

    it('renders actions content', () => {
        //Arrange & Act
        render(<Card title={title} actions={<button>Action</button>} />);

        //Assert
        expect(screen.getByRole('button', { name: /action/i })).toBeInTheDocument();
    });

    it('merges custom className', () => {
        //Arrange & Act
        render(<Card title={title} className="custom-class" />);
        const card = screen.getByRole('heading', { name: title }).closest('div')!.parentElement!;

        //Assert
        expect(card).toHaveClass('custom-class');
    });

    it('forwards HTML div props (e.g., onClick, data-*)', () => {
        //Arrange
        const onClick = jest.fn();

        //Act
        render(<Card title={title} data-testid="card" onClick={onClick} clickable />);
        const card = screen.getByTestId('card');
        fireEvent.click(card);

        //Assert
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
