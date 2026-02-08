import { ShoppingCart, Plus, Minus, Trash2, X, Send, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/hooks/useCart';
import { useState } from 'react';

export default function Cart() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    setIsCheckingOut(true);
    
    // Generate WhatsApp message
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/966580154064?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setIsCheckingOut(false);
      clearCart();
      setIsCartOpen(false);
    }, 1000);
  };

  const generateWhatsAppMessage = () => {
    const itemsList = items
      .map((item, index) => {
        const flavor = item.selectedFlavor ? ` - ${item.selectedFlavor}` : '';
        return `${index + 1}. ${item.name}${flavor} - ${item.quantity} × ${item.price} ريال = ${item.quantity * item.price} ريال`;
      })
      .join('\n');

    return `السلام عليكم،

أرغب في طلب المنتجات التالية:

${itemsList}

الإجمالي: ${totalPrice} ريال

يرجى تأكيد الطلب وإرسال تفاصيل الدفع.

شكراً`;
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent side="left" className="w-full sm:w-[450px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            سلة التسوق
            {items.length > 0 && (
              <Badge className="bg-green-500 text-white">
                {items.length} منتج
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">السلة فارغة</h3>
            <p className="text-gray-500 mb-6">
              ابدأ التسوق واضف منتجاتك المفضلة إلى السلة
            </p>
            <Button onClick={() => setIsCartOpen(false)} className="gradient-primary text-white">
              تصفح المنتجات
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedFlavor}`}
                    className="bg-gray-50 rounded-xl p-4"
                  >
                    <div className="flex gap-4">
                      {/* Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />

                      {/* Details */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                            {item.selectedFlavor && (
                              <p className="text-sm text-gray-500">{item.selectedFlavor}</p>
                            )}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-left">
                            <p className="font-bold text-green-600">
                              {item.price * item.quantity} ريال
                            </p>
                            <p className="text-xs text-gray-500">{item.price} ريال/وحدة</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <SheetFooter className="border-t pt-4 flex-col gap-4">
              {/* Summary */}
              <div className="w-full space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{totalPrice} ريال</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>التوصيل</span>
                  <span className="text-green-600">مجاني</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي</span>
                  <span className="text-green-600">{totalPrice} ريال</span>
                </div>
              </div>

              {/* Actions */}
              <div className="w-full space-y-2">
                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full gradient-primary text-white py-6"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {isCheckingOut ? 'جاري الإرسال...' : 'إتمام الطلب عبر واتساب'}
                </Button>
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="w-full border-gray-300 text-gray-600"
                >
                  <X className="w-4 h-4 mr-2" />
                  إفراغ السلة
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
