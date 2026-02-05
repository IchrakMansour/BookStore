import React, { useState } from 'react';
import { Book } from '../types';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Check, BookOpen, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setIsAdding(true);
      await addToCart({ bookId: book.id, quantity: 1 });
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <div className="relative h-52 bg-muted flex items-center justify-center overflow-hidden border-b p-4">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="max-w-full max-h-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center text-muted-foreground">
            <BookOpen className="h-16 w-16 mb-2" />
            <span className="text-sm">No Cover</span>
          </div>
        )}
      </div>

      <CardContent className="flex-1 p-4">
        <h3
          className="text-lg font-semibold text-foreground line-clamp-2 mb-1"
          title={book.title}
        >
          {book.title}
        </h3>
        <p
          className="text-muted-foreground text-sm line-clamp-1"
          title={`by ${book.author}`}
        >
          by <span className="font-medium">{book.author}</span>
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex flex-col gap-3">
        <div className="w-full">
          <span className="text-2xl font-bold text-primary">
            {book.price.toFixed(2)}&nbsp;€
          </span>
        </div>

        <Button
          className="w-full"
          onClick={handleAddToCart}
          disabled={isAdding || isAdded}
          variant={isAdded ? "secondary" : "default"}
        >
          {isAdding ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Adding...
            </>
          ) : isAdded ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BookCard;
