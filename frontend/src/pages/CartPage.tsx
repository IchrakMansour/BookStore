import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItemComponent from '../components/CartItemComponent';
import { ShoppingCart, ArrowRight, ShoppingBag, Package, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';

const CartPage: React.FC = () => {
  const { cart, isLoading } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-background">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex flex-col justify-center items-center min-h-[300px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground text-lg">Loading cart...</p>
          </div>
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-background">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Looks like you haven't added anything to your cart yet. Start exploring our collection!
            </p>
            <Link to="/">
              <Button size="lg">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Browse Books
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Card>
          <CardHeader className="bg-slate-900 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-3">
              <ShoppingCart className="h-6 w-6" />
              Shopping Cart
            </CardTitle>
            <p className="text-slate-300 text-sm">
              {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'} in your cart
            </p>
          </CardHeader>

          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Cart Items */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Cart Items
                </h2>
                <div className="space-y-3">
                  {cart.items.map((item) => (
                    <CartItemComponent key={item.id} item={item} />
                  ))}
                </div>
              </div>

              <Separator orientation="vertical" className="hidden lg:block" />

              {/* Order Summary */}
              <div className="lg:w-80">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Order Summary
                </h2>

                {/* Item Breakdown */}
                <div className="bg-muted rounded-lg p-4 mb-4">
                  <div className="space-y-3">
                    {cart.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground flex-1 pr-2">
                          {item.bookTitle} <span className="text-muted-foreground/60">× {item.quantity}</span>
                        </span>
                        <span className="font-medium text-foreground">{item.subtotal.toFixed(2)}&nbsp;€</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtotal & Shipping */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-medium">{cart.total.toFixed(2)}&nbsp;€</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                </div>

                <Separator className="my-4" />

                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    {cart.total.toFixed(2)}&nbsp;€
                  </span>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                  <Button onClick={handleCheckout} className="w-full" size="lg">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <Link to="/" className="block">
                    <Button variant="outline" className="w-full">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CartPage;
