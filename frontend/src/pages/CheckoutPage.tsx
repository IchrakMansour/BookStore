import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';
import { CreditCard, ArrowLeft, Shield, Check, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';

const CheckoutPage: React.FC = () => {
  const { cart, refreshCart, isLoading } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect to cart if cart is empty (after loading completes)
  useEffect(() => {
    if (!isLoading && cart.items.length === 0) {
      navigate('/cart');
    }
  }, [isLoading, cart.items.length, navigate]);

  const handlePlaceOrder = async () => {
    try {
      setIsProcessing(true);
      setError(null);
      const order = await orderService.createOrder();
      await refreshCart();
      // Fetch all orders to get the correct order number
      const allOrders = await orderService.getOrders();
      const orderNumber = allOrders.length;
      navigate(`/orders/${order.id}`, { state: { newOrder: true, orderNumber } });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Show loading state while cart is loading or when cart is empty (redirect will happen via useEffect)
  if (isLoading || cart.items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <CreditCard className="h-8 w-8 text-primary" />
            Checkout
          </h1>
          <p className="text-muted-foreground mt-1">Review your order and complete the purchase</p>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-6">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Order Summary */}
          <div className="flex-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cart.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center py-4 border-b last:border-0">
                      <div className="flex-1">
                        <span className="font-semibold text-foreground">{item.bookTitle}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">Qty: {item.quantity}</span>
                          <span className="text-sm text-muted-foreground">×</span>
                          <span className="text-sm text-muted-foreground">{item.bookPrice.toFixed(2)}&nbsp;€</span>
                        </div>
                      </div>
                      <span className="font-bold text-foreground">{item.subtotal.toFixed(2)}&nbsp;€</span>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{cart.total.toFixed(2)}&nbsp;€</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    {cart.total.toFixed(2)}&nbsp;€
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Section */}
          <div className="lg:w-96">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-green-600 mb-4">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm font-medium">Secure Checkout</span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Free shipping on all orders</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Secure payment processing</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Order tracking available</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-xs mb-6">
                  By placing this order, you agree to our terms and conditions.
                </p>

                <Button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full mb-3"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4 mr-2" />
                      Place Order - {cart.total.toFixed(2)}&nbsp;€
                    </>
                  )}
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => navigate('/cart')}
                  className="w-full"
                  disabled={isProcessing}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Cart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
