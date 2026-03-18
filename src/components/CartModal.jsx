export default function CartModal({ cart, totalPrice, onClose, onRemove, onCheckout }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Your Cart 🛒</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 text-2xl font-bold transition-colors">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">Your cart is empty Go Shopping Now!</p>
          ) : (
            <ul className="space-y-4">
              {cart.map((item, index) => (
                <li key={index} className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-contain bg-white rounded-md p-1" />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-1">{item.title}</h3>
                    <p className="text-blue-600 font-bold">${item.price.toFixed(2)}</p>
                  </div>
                  <button onClick={() => onRemove(index)} className="bg-red-100 text-red-500 hover:bg-red-500 hover:text-white px-3 py-1 rounded-lg text-sm font-bold transition-colors">delete</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-bold text-gray-600">Total:</span>
            <span className="text-2xl font-black text-green-600">${totalPrice.toFixed(2)}</span>
          </div>
          <button onClick={onCheckout} className={`w-full py-4 rounded-xl font-bold text-lg transition-colors ${cart.length === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white shadow-lg active:scale-95'}`} disabled={cart.length === 0}>
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  )
}