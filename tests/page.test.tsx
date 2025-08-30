import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Page from '../app/page';

describe('Page', () => {
    it('renders a heading', () => {
        //Arrange & Act
        render(<Page />);
        const heading = screen.getByRole('heading', { level: 1 });

        //Assert
        expect(heading).toBeInTheDocument();
    });

    it('renders homepage unchanged', () => {
        //Arrange & Act
        const { container } = render(<Page />);

        //Assert
        expect(container).toMatchSnapshot();
    });
});
