import { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Star, Filter, ChevronDown, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/hooks/useCart';
import { products, categories } from '@/data/products';
import type { Product } from '@/types';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [visibleCount, setVisibleCount] = useState(8);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filteredProducts = products
    .filter((p) => selectedCategory === 'all' || p.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleAddToCart = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, quantity, selectedFlavor || undefined);
      setSelectedProduct(null);
      setQuantity(1);
      setSelectedFlavor('');
    }
  };

  const openProductDialog = (product: Product) => {
    setSelectedProduct(product);
    setSelectedFlavor(product.flavors?.[0] || '');
    setQuantity(1);
  };

  return (
    <section id="products" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <Badge className="mb-4 px-4 py-2 bg-green-100 text-green-700 hover:bg-green-100 border-0">
            المجموعة الكاملة
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            أفضل مكملات العالم <span className="text-gradient">بين يديك</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            اكتشف مجموعتنا الواسعة من المكملات الغذائية الأصلية المصممة لدعم أهدافك الرياضية والصحية
          </p>
        </div>

        {/* Filters */}
        <div className="reveal flex flex-col lg:flex-row gap-4 justify-between items-center mb-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setVisibleCount(8);
                }}
                className={`category-btn px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'active'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.name}
                <span className="mr-1 text-xs opacity-70">({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">الأحدث</SelectItem>
                <SelectItem value="price-low">الأقل سعراً</SelectItem>
                <SelectItem value="price-high">الأعلى سعراً</SelectItem>
                <SelectItem value="name">أبجدياً</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleProducts.map((product, index) => (
            <div
              key={product.id}
              className="reveal product-card bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.badge && (
                  <Badge className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 to-amber-500 text-white border-0">
                    {product.badge}
                  </Badge>
                )}
                {product.originalPrice && (
                  <Badge className="absolute top-3 left-3 bg-red-500 text-white border-0">
                    خصم
                  </Badge>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    onClick={() => openProductDialog(product)}
                    className="bg-white text-gray-900 hover:bg-gray-100"
                  >
                    عرض التفاصيل
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>

                {product.flavors && (
                  <p className="text-xs text-gray-400 mb-3">
                    {product.flavors.length} نكهة متوفرة
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-green-600">{product.price}</span>
                    <span className="text-sm text-gray-500">ريال</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => openProductDialog(product)}
                    className="gradient-primary text-white rounded-full w-10 h-10 p-0"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="text-center mt-10 reveal">
            <Button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              variant="outline"
              size="lg"
              className="px-8 border-2 border-green-500 text-green-600 hover:bg-green-50"
            >
              عرض المزيد ({filteredProducts.length - visibleCount})
              <ChevronDown className="w-4 h-4 mr-2" />
            </Button>
          </div>
        )}

        {/* Product Dialog */}
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedProduct && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedProduct.name}</DialogTitle>
                </DialogHeader>

                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  {/* Image */}
                  <div className="rounded-xl overflow-hidden">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-64 object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                      <span className="font-medium">{selectedProduct.rating}</span>
                      <span className="text-gray-500">({selectedProduct.reviews} تقييم)</span>
                    </div>

                    <p className="text-gray-600 mb-4">{selectedProduct.description}</p>

                    {selectedProduct.servings && (
                      <p className="text-sm text-gray-500 mb-4">
                        <span className="font-medium">الحصص:</span> {selectedProduct.servings}
                      </p>
                    )}

                    {/* Flavors */}
                    {selectedProduct.flavors && selectedProduct.flavors.length > 0 && (
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">اختر النكهة:</label>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.flavors.map((flavor) => (
                            <button
                              key={flavor}
                              onClick={() => setSelectedFlavor(flavor)}
                              className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                                selectedFlavor === flavor
                                  ? 'bg-green-500 text-white border-green-500'
                                  : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'
                              }`}
                            >
                              {flavor}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Quantity */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">الكمية:</label>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                        <button
                          onClick={() => setQuantity((q) => q + 1)}
                          className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price & Add to Cart */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <span className="text-3xl font-bold text-green-600">
                          {selectedProduct.price * quantity}
                        </span>
                        <span className="text-gray-500 mr-1">ريال</span>
                      </div>
                      <Button
                        onClick={handleAddToCart}
                        className="gradient-primary text-white px-6"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        أضف للسلة
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
