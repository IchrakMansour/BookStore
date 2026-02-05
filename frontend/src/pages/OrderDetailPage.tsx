import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { Order } from '../types';
import { orderService } from '../services/orderService';
import { Package, ArrowLeft, ShoppingBag, CheckCircle, AlertCircle, BookOpen, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';

const OrderDetailPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isNewOrder = (location.state as any)?.newOrder;
  const orderNumber = (location.state as any)?.orderNumber;

  useEffect(() => {
    if (orderId) {
      loadOrder(parseInt(orderId));
    }
  }, [orderId]);

  const loadOrder = async (id: number) => {
    try {
      setIsLoading(true);
      const data = await orderService.getOrderById(id);
      setOrder(data);
    } catch (err) {
      setError('Failed to load order details');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-background">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="flex flex-col justify-center items-center min-h-[300px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground text-lg">Loading order...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-background">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center">
            <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
            <p className="text-destructive text-lg mb-4">{error || 'Order not found'}</p>
            <Link to="/orders">
              <Button variant="link">Back to Orders</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Message */}
        {isNewOrder && (
          <div className="flex items-center gap-3 bg-green-50 text-green-700 px-6 py-4 rounded-lg mb-6 border border-green-200">
            <CheckCircle className="h-6 w-6 flex-shrink-0" />
            <div>
              <p className="font-semibold">Order placed successfully!</p>
              <p className="text-sm text-green-600">Thank you for your purchase.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-3 bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-6">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center">
            <Package className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Order #{orderNumber || order.id}</h1>
            <p className="text-muted-foreground">{formatDate(order.createdAt)}</p>
          </div>
        </div>

        {/* Order Items */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                  <div className="w-16 h-20 bg-background rounded flex items-center justify-center flex-shrink-0 overflow-hidden border">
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
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{item.bookTitle}</h4>
                    <p className="text-muted-foreground text-sm">{item.bookAuthor}</p>
                    <p className="text-primary font-medium">{item.price.toFixed(2)}&nbsp;€ each</p>
                  </div>
                  <div className="text-right">
                    <span className="text-muted-foreground text-sm">Qty: {item.quantity}</span>
                    <p className="text-lg font-bold text-foreground">{item.subtotal.toFixed(2)}&nbsp;€</p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-foreground">Total</span>
              <span className="text-2xl font-bold text-primary">
                {order.total.toFixed(2)}&nbsp;€
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/orders">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Orders
            </Button>
          </Link>
          <Link to="/">
            <Button>
              <ShoppingBag className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
