import { useState, useMemo, useEffect } from 'react';
import { services, categories, exchangeRates, type Service, type Currency, type CartItem } from '@/data/brandbook-calculator-data';

export function BrandbookCalculator() {
  const [showCart, setShowCart] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [basePrices, setBasePrices] = useState<Record<string, number>>({});

  // Initialize base prices
  useEffect(() => {
    const prices: Record<string, number> = {};
    services.forEach(service => {
      prices[service.id] = service.price;
    });
    setBasePrices(prices);
  }, []);

  // Filter services by category
  const filteredServices = useMemo(() => {
    if (selectedCategory === 'all') {
      return services;
    }
    return services.filter(s => s.category === selectedCategory);
  }, [selectedCategory]);

  // Calculate price in selected currency
  const getPriceInCurrency = (price: number, targetCurrency?: Currency): number => {
    const target = targetCurrency || currency;
    if (target === 'EUR') {
      return price;
    }
    const rate = exchangeRates.EUR[target];
    return price * rate;
  };

  // Format price
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  // Calculate subtotal
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const basePrice = item.basePrice || item.price || basePrices[item.id] || 0;
      return sum + basePrice;
    }, 0);
  }, [cart, basePrices]);

  // Calculate VAT (20%)
  const vat = useMemo(() => {
    return subtotal * 0.20;
  }, [subtotal]);

  // Calculate total
  const total = useMemo(() => {
    return subtotal + vat;
  }, [subtotal, vat]);

  // Check if service is in cart
  const isInCart = (serviceId: string): boolean => {
    return cart.some(item => item.id === serviceId);
  };

  // Toggle service in cart
  const toggleService = (service: Service) => {
    if (service.example) return; // Don't add examples to cart
    
    const index = cart.findIndex(item => item.id === service.id);
    if (index > -1) {
      setCart(cart.filter(item => item.id !== service.id));
    } else {
      const basePrice = basePrices[service.id] || service.price;
      setCart([...cart, {
        ...service,
        basePrice,
        price: getPriceInCurrency(basePrice)
      }]);
    }
  };

  // Remove from cart
  const removeFromCart = (serviceId: string) => {
    setCart(cart.filter(item => item.id !== serviceId));
  };

  // Update currency
  const updateCurrency = (newCurrency: Currency) => {
    setCurrency(newCurrency);
    setCart(cart.map(item => {
      const basePrice = item.basePrice || basePrices[item.id] || item.price;
      return {
        ...item,
        basePrice,
        price: getPriceInCurrency(basePrice, newCurrency)
      };
    }));
  };

  // Checkout
  const checkout = () => {
    if (cart.length === 0) return;
    
    const order = {
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.basePrice || item.price,
        priceInCurrency: getPriceInCurrency(item.basePrice || item.price)
      })),
      subtotal,
      subtotalInCurrency: getPriceInCurrency(subtotal),
      vat,
      vatInCurrency: getPriceInCurrency(vat),
      total,
      totalInCurrency: getPriceInCurrency(total),
      currency,
      date: new Date().toISOString()
    };
    
    console.log('Order:', order);
    
    const orderText = `Заказ оформлен!\n\n` +
      `Итого: ${formatPrice(getPriceInCurrency(total))} ${currency}\n` +
      (currency !== 'RUB' ? `≈ ${formatPrice(getPriceInCurrency(total, 'RUB'))} RUB\n` : '') +
      (currency !== 'USD' ? `≈ ${formatPrice(getPriceInCurrency(total, 'USD'))} USD\n` : '') +
      `\nКоличество позиций: ${cart.length}\n\n` +
      `Детали заказа отправлены в консоль.`;
    
    alert(orderText);
  };

  return (
    <div className="bg-gradient-to-br from-black to-gray-900 min-h-screen text-white -m-[8px] lg:-ml-0">
      {/* Header */}
      <header className="bg-black border-b border-black sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-transparent">
                <img 
                  src="https://res.cloudinary.com/glide/image/fetch/f_auto,h_150,c_limit/https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Fglide-prod.appspot.com%2Fo%2Ficon-images%252Fanonymous-bababa7b-6ba5-4f52-b10a-003d8ef2d60b.png%3Falt%3Dmedia%26token%3D16b5066e-beff-4c7d-98ad-a23b47fba169" 
                  alt="BMD Studio" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-xl font-bold text-yellow-400">BMD Studio</h1>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={currency}
                onChange={(e) => updateCurrency(e.target.value as Currency)}
                className="bg-gray-800 text-white border border-gray-700 rounded-lg px-3 py-1 text-sm"
              >
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="RUB">RUB</option>
              </select>
              <button 
                onClick={() => setShowCart(!showCart)} 
                className="relative"
              >
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="bg-gray-900 border-b border-gray-800 sticky top-16 z-40 overflow-x-auto">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-2">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === 'all' 
                  ? 'bg-yellow-400 text-black' 
                  : 'bg-gray-800 text-gray-300'
              }`}
            >
              Все услуги
            </button>
            {categories.map(category => (
              <button 
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category.id 
                    ? 'bg-yellow-400 text-black' 
                    : 'bg-gray-800 text-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Калькулятор стоимости брендбука и айдентики</h2>
          <p className="text-gray-400">Выберите необходимые услуги и компоненты. Цены указаны в средних европейских тарифах.</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map(service => (
            <div 
              key={service.id}
              className="bg-black rounded-xl p-4 border border-gray-800 hover:border-yellow-400 transition-all flex flex-col h-full"
              style={{ animation: 'fadeIn 0.3s ease-in-out' }}
            >
              <div className="mb-3 flex-1 flex flex-col">
                <div className="w-full h-32 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-lg mb-3 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {service.example && service.image ? (
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">{service.icon}</span>
                  )}
                </div>
                <h3 className="font-bold text-lg mb-1 flex-shrink-0">{service.name}</h3>
                <p className="text-sm text-gray-400 mb-3 flex-shrink-0">{service.description}</p>
                {!service.example && (
                  <div className="flex items-center justify-between mb-3 flex-shrink-0">
                    <div>
                      <span className="text-2xl font-bold text-yellow-400">
                        {formatPrice(getPriceInCurrency(service.price))}
                      </span>
                      <span className="text-sm text-gray-400 ml-1">{currency}</span>
                    </div>
                  </div>
                )}
                {service.example && (
                  <div className="flex items-center justify-between mb-3 flex-shrink-0">
                    <div>
                      <span className="text-sm font-semibold text-yellow-400">Пример брендбука</span>
                    </div>
                  </div>
                )}
                {service.includes && (
                  <div className="text-xs text-gray-500 mb-3 flex-1 min-h-0">
                    <p className="font-semibold mb-1">Включает:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {service.includes.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="mt-auto flex-shrink-0">
                {!service.example ? (
                  <button 
                    onClick={() => toggleService(service)}
                    className={`w-full py-2 px-4 rounded-lg font-semibold transition-all ${
                      isInCart(service.id)
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-yellow-400 hover:bg-yellow-500 text-black'
                    }`}
                  >
                    {isInCart(service.id) ? 'В корзине ✓' : 'Добавить в корзину'}
                  </button>
                ) : (
                  <a 
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 rounded-lg font-semibold transition-all bg-yellow-400 hover:bg-yellow-500 text-black text-center block"
                  >
                    👁️ Просмотреть брендбук
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            style={{ top: '64px' }}
            onClick={() => setShowCart(false)}
          />
          <div 
            className={`fixed inset-y-0 right-0 w-full md:w-96 bg-gray-900 border-l border-gray-800 z-50 transform transition-transform duration-300 ${
              showCart ? 'translate-x-0' : 'translate-x-full'
            }`}
            style={{ top: '64px' }}
          >
            <div className="h-full flex flex-col">
              {/* Cart Header */}
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <h3 className="text-xl font-bold text-yellow-400">Корзина</h3>
                <button 
                  onClick={() => setShowCart(false)} 
                  className="text-gray-400 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-400 py-8">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                    <p>Корзина пуста</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div 
                      key={item.id} 
                      className="bg-gray-800 rounded-lg p-3 mb-3"
                      style={{ animation: 'fadeIn 0.3s ease-in-out' }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{item.name}</h4>
                          <p className="text-sm text-gray-400">{item.description}</p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-400 hover:text-red-300 ml-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                          </svg>
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-yellow-400 font-bold">
                          {formatPrice(getPriceInCurrency(item.basePrice || item.price))}
                        </span>
                        <span className="text-gray-400 text-sm">{currency}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              <div className="p-4 border-t border-gray-800 bg-gray-800">
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Промежуточная сумма:</span>
                    <span className="text-white font-semibold">{formatPrice(getPriceInCurrency(subtotal))}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">НДС (20%):</span>
                    <span className="text-white font-semibold">{formatPrice(getPriceInCurrency(vat))}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-700">
                    <span>Итого:</span>
                    <span className="text-yellow-400">{formatPrice(getPriceInCurrency(total))}</span>
                  </div>
                  {currency !== 'RUB' && (
                    <div className="text-xs text-gray-400 mt-1 text-right">
                      ≈ {formatPrice(getPriceInCurrency(total, 'RUB'))} RUB
                    </div>
                  )}
                  {currency !== 'USD' && (
                    <div className="text-xs text-gray-400 mt-1 text-right">
                      ≈ {formatPrice(getPriceInCurrency(total, 'USD'))} USD
                    </div>
                  )}
                </div>
                <button 
                  onClick={checkout}
                  disabled={cart.length === 0}
                  className={`w-full py-3 px-4 rounded-lg font-bold transition-all ${
                    cart.length === 0
                      ? 'bg-gray-700 cursor-not-allowed'
                      : 'bg-yellow-400 hover:bg-yellow-500 text-black'
                  }`}
                >
                  Оформить заказ
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
