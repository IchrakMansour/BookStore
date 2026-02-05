import React, { useState } from 'react';
import { CartItem } from '../types';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, BookOpen } from 'lucide-react';
import { Button } from './ui/button';

interface CartItemComponentProps {
  item: CartItem;
}

const CartItemComponent: React.FC<CartItemComponentProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      setIsUpdating(true);
      await updateQuantity(item.id, newQuantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    try {
      setIsUpdating(true);
      await removeItem(item.id);
    } catch (error) {
      console.error('Failed to remove item:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center p-4 bg-card rounded-lg border">
      <div className="flex items-center gap-4 flex-1 mb-4 sm:mb-0">
        <div className="w-16 h-20 bg-muted rounded flex items-center justify-center flex-shrink-0 overflow-hidden border">
          {item.bookCoverImage ? (
            <img
              src={item.bookCoverImage}
              alt={item.bookTitle}
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <BookOpen className="h-6 w-6 text-muted-foreground" />
          )}
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-1">{item.bookTitle}</h4>
          <p className="text-muted-foreground text-sm mb-1">{item.bookAuthor}</p>
          <p className="text-primary font-medium">{item.bookPrice.toFixed(2)}&nbsp;€</p>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
        <div className="flex items-center gap-1 bg-muted rounded-md p-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={isUpdating || item.quantity <= 1}
            className="h-8 w-8"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-10 text-center font-semibold text-foreground">{item.quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={isUpdating}
            className="h-8 w-8"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <div className="min-w-[80px] text-right">
          <span className="text-lg font-bold text-primary">
            {item.subtotal.toFixed(2)}&nbsp;€
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleRemove}
          disabled={isUpdating}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default CartItemComponent;
