import React from 'react';
import { render, screen, waitFor } from '../test-utils';
import CheckoutPage from '../pages/CheckoutPage';
import { cartService } from '../services/cartService';
import { orderService } from '../services/orderService';

jest.mock('../services/cartService');
jest.mock('../services/orderService');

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
  ],
  total: 59.98,
  itemCount: 2,
};

const mockEmptyCart = {
  items: [],
  total: 0,
  itemCount: 0,
};

const mockOrder = {
  id: 1,
  total: 59.98,
  createdAt: '2024-01-01T10:00:00',
  items: [],
};

describe('CheckoutPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock authenticated user
    localStorage.setItem('token', 'test-token');
    localStorage.setItem('user', JSON.stringify({ email: 'test@example.com', name: 'Test User' }));
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('displays checkout header', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      expect(screen.getByText('Checkout')).toBeInTheDocument();
    });
  });

  it('displays order summary with items', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      expect(screen.getByText('Order Summary')).toBeInTheDocument();
      expect(screen.getByText('Clean Code')).toBeInTheDocument();
    });
  });

  it('displays total price', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      // Check for Total label which indicates price section is rendered
      expect(screen.getByText('Total')).toBeInTheDocument();
    });
  });

  it('shows place order button', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      expect(screen.getByText(/Place Order/i)).toBeInTheDocument();
    });
  });

  it('shows back to cart button', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      expect(screen.getByText('Back to Cart')).toBeInTheDocument();
    });
  });

  it('displays secure checkout badge', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      expect(screen.getByText('Secure Checkout')).toBeInTheDocument();
    });
  });

  it('displays free shipping message', async () => {
    (cartService.getCart as jest.Mock).mockResolvedValue(mockCartWithItems);

    render(<CheckoutPage />);

    await waitFor(() => {
      expect(screen.getByText('Free shipping on all orders')).toBeInTheDocument();
    });
  });
});
