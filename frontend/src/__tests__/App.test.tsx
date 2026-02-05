import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import { bookService } from '../services/bookService';

jest.mock('../services/bookService');

describe('App', () => {
  beforeEach(() => {
    (bookService.getAllBooks as jest.Mock).mockResolvedValue([]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders navbar with brand', async () => {
    render(<App />);

    expect(screen.getByText('BookStore')).toBeInTheDocument();

    // Wait for async operations to complete to avoid act() warnings
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
  });

  it('renders login and sign up links when not authenticated', async () => {
    render(<App />);

    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();

    // Wait for async operations to complete
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
  });

  it('renders books link', async () => {
    render(<App />);

    expect(screen.getByText('Books')).toBeInTheDocument();

    // Wait for async operations to complete
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });
  });
});
