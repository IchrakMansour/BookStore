import React from 'react';
import { render, screen, waitFor } from '../test-utils';
import CartPage from '../pages/CartPage';
import { cartService } from '../services/cartService';

jest.mock('../services/cartService');

const mockCartWithItems = {
  items: [
    {
      id: 1,
      bookId: 1,
      bookTitle: 'Clean Code',
      bookAuthor: 'Robert C. Martin',
      bookPrice: 29.99,
      bookCoverImage: '',
      quantity: 2,
      subtotal: 59.98,
    },
    {
      id: 2,
      bookId: 2,
      bookTitle: 'The Pragmatic Programmer',
      bookAuthor: 'David Thomas',
      bookPrice: 49.99,
      bookCoverImage: '',
      quantity: 1,
      subtotal: 49.99,
    },
  ],
  total: 109.97,
  itemCount: 3,
};

const mockEmptyCart = {
  items: [],
  total: 0,
  itemCount: 0,
};

describe('CartPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock authenticated user
    localStorage.setItem('token', 'test-token');
    localStorage.setItem('user', JSON.stringify({ email: 'test@example.com', name: 'Test User' }));
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('displays empty cart message when cart is empty', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockEmptyCart);

    render(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    });
  });

  it('displays cart items when cart has items', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CartPage />);

    await waitFor(() => {
      expect(screen.getAllByText('Clean Code').length).toBeGreaterThan(0);
    });
  });

  it('displays order summary', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Order Summary')).toBeInTheDocument();
    });
  });

  it('displays item count in cart header', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText(/3 items in your cart/i)).toBeInTheDocument();
    });
  });

  it('shows checkout button when cart has items', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Proceed to Checkout')).toBeInTheDocument();
    });
  });

  it('shows browse books link when cart is empty', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockEmptyCart);

    render(<CartPage />);

    await waitFor(() => {
      expect(screen.getByText('Browse Books')).toBeInTheDocument();
    });
  });
});
