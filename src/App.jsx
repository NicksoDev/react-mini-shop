import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import CartModal from './components/CartModal'
import ReceiptModal from './components/ReceiptModal'
import Toast from './components/Toast'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false)
  const [lastOrder, setLastOrder] = useState([])
  const [lastTotal, setLastTotal] = useState(0)
  const [toastMessage, setToastMessage] = useState(null)
  const [toastTimer, setToastTimer] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error("Error:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const addToCart = (product) => {
    setCart([...cart, product]) 
    setToastMessage("Add an item to your cart! 🛒")
    
    if (toastTimer) clearTimeout(toastTimer)
    
    const newTimer = setTimeout(() => setToastMessage(null), 3000)
    setToastTimer(newTimer)
  }

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove))
  }

  const handleCheckout = () => {
    setLastOrder([...cart])
    setLastTotal(totalPrice)
    setIsCartOpen(false)
    setCart([]) 
    setIsCheckoutSuccess(true) 
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)
  const categories = ['all', ...new Set(products.map(item => item.category))]
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-10 relative">

      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-2xl font-semibold text-gray-500 animate-pulse">กำลังโหลดสินค้า...</p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4">

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full font-bold text-sm capitalize transition-all ${selectedCategory === category ? 'bg-gray-800 text-white shadow-md transform scale-105' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 hover:border-gray-300'}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </div>
      )}

      {isCartOpen && (
        <CartModal 
          cart={cart} 
          totalPrice={totalPrice} 
          onClose={() => setIsCartOpen(false)} 
          onRemove={removeFromCart} 
          onCheckout={handleCheckout} 
        />
      )}

      {isCheckoutSuccess && (
        <ReceiptModal 
          lastOrder={lastOrder} 
          lastTotal={lastTotal} 
          onClose={() => setIsCheckoutSuccess(false)} 
        />
      )}

      <Toast 
        message={toastMessage} 
        onClose={() => {
          setToastMessage(null)
          if (toastTimer) clearTimeout(toastTimer)
        }} 
      />

    </div>
  )
}

export default App