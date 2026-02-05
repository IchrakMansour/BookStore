import React from 'react';
import { render, screen } from '../test-utils';
import BookCard from '../components/BookCard';
import { Book } from '../types';

const mockBook: Book = {
  id: 1,
  title: 'Clean Code',
  author: 'Robert C. Martin',
  price: 29.99,
  description: 'A Handbook of Agile Software Craftsmanship',
  isbn: '978-0132350884',
  coverImage: '',
};

describe('BookCard', () => {
  it('renders book information', () => {
    render(<BookCard book={mockBook} />);

    expect(screen.getByText('Clean Code')).toBeInTheDocument();
    expect(screen.getByText('Robert C. Martin')).toBeInTheDocument();
    expect(screen.getByText(/29\.99/)).toBeInTheDocument();
  });

  it('renders Add to Cart button', () => {
    render(<BookCard book={mockBook} />);

    expect(screen.getByText('Add to Cart')).toBeInTheDocument();
  });

  it('displays "No Cover" placeholder when no cover image', () => {
    render(<BookCard book={mockBook} />);

    expect(screen.getByText('No Cover')).toBeInTheDocument();
  });
});
