import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button } from './Button';

describe('<Button />', () => {
    it('renders with the provided label', () => {
        //Arrange & Act
        render(<Button label="Click me" />);

        //Assert
        expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
        //Arrange
        const onClick = jest.fn();

        //Act
        render(<Button label="Press" onClick={onClick} />);
        fireEvent.click(screen.getByRole('button', { name: /press/i }));

        //Assert
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('applies primary variant classes when primary=true', () => {
        //Arrange & Act
        render(<Button label="Primary" primary />);
        const btn = screen.getByRole('button', { name: /primary/i });

        //Assert
        expect(btn).toHaveClass('bg-blue-600', 'text-white', 'hover:bg-blue-700', 'focus:ring-blue-500');
    });

    it('applies secondary (default) variant classes when primary=false', () => {
        //Arrange & Act
        render(<Button label="Secondary" />);
        const btn = screen.getByRole('button', { name: /secondary/i });

        //Assert
        expect(btn).toHaveClass('bg-gray-100', 'text-gray-900', 'hover:bg-gray-200', 'focus:ring-gray-400');
    });

    it('applies size classes for "small"', () => {
        //Arrange & Act
        render(<Button label="Small" size="small" />);
        const btn = screen.getByRole('button', { name: /small/i });

        //Assert
        expect(btn).toHaveClass('px-3', 'py-1', 'text-sm');
    });

    it('applies size classes for "large"', () => {
        //Arrange & Act
        render(<Button label="Large" size="large" />);
        const btn = screen.getByRole('button', { name: /large/i });

        //Assert
        expect(btn).toHaveClass('px-5', 'py-3', 'text-lg');
    });

    it('defaults to size "medium" and primary=false', () => {
        //Arrange & Act
        render(<Button label="Default" />);
        const btn = screen.getByRole('button', { name: /default/i });

        //Assert
        expect(btn).toHaveClass('font-medium', 'rounded-md', 'focus:outline-none', 'focus:ring-2', 'focus:ring-offset-2', 'transition-colors');
        expect(btn).toHaveClass('px-4', 'py-2', 'text-base');
        expect(btn).toHaveClass('bg-gray-100', 'text-gray-900');
    });

    it('respects inline backgroundColor style override', () => {
        //Arrange & Act
        render(<Button label="Styled" backgroundColor="#ff0000" />);
        const btn = screen.getByRole('button', { name: /styled/i });

        //Assert
        expect(btn).toHaveStyle({ backgroundColor: '#ff0000' });
    });
});
