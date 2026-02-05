import React from 'react';
import { render, screen, waitFor } from '../test-utils';
import BooksPage from '../pages/BooksPage';
import { bookService } from '../services/bookService';

jest.mock('../services/bookService');

const mockBooks = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    price: 29.99,
    description: 'A Handbook',
    isbn: '978-0132350884',
    coverImage: '',
  },
  {
    id: 2,
    title: 'The Pragmatic Programmer',
    author: 'David Thomas',
    price: 49.99,
    description: 'Your Journey',
    isbn: '978-0135957059',
    coverImage: '',
  },
];

describe('BooksPage', () => {
  beforeEach(() => {
    (bookService.getAllBooks as jest.Mock).mockResolvedValue(mockBooks);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders page title', async () => {
    render(<BooksPage />);

    await waitFor(() => {
      expect(screen.getByText('Discover Your Next Read')).toBeInTheDocument();
    });
  });

  it('displays books from API', async () => {
    render(<BooksPage />);

    await waitFor(() => {
      expect(screen.getByText('Clean Code')).toBeInTheDocument();
      expect(screen.getByText('The Pragmatic Programmer')).toBeInTheDocument();
    });
  });

  it('has a search input', async () => {
    render(<BooksPage />);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    });
  });

  it('shows loading state initially', async () => {
    render(<BooksPage />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    // Wait for loading to complete to avoid act() warnings
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
  });
});
