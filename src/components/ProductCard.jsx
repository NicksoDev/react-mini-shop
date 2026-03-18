export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300 group">
      <div className="h-48 flex justify-center items-center mb-4 bg-white p-2 rounded-lg overflow-hidden">
        <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
      </div>
      <span className="text-xs font-bold text-blue-500 mb-1 uppercase tracking-wider">{product.category}</span>
      <h2 className="text-sm font-semibold text-gray-700 line-clamp-2 mb-2" title={product.title}>{product.title}</h2>
      <p className="text-2xl font-black text-gray-900 mt-auto mb-4">${product.price.toFixed(2)}</p>
      <button onClick={() => onAddToCart(product)} className="w-full bg-gray-900 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl transition-colors active:scale-95">
        Add to Cart
      </button>
    </div>
  )
}