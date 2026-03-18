export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 py-4 px-8 sticky top-0 z-40 flex justify-between items-center mb-8">
      <h1 className="text-2xl font-black text-blue-600 tracking-tight">
        MINI<span className="text-gray-800">SHOP</span>
      </h1>
      <button onClick={onOpenCart} className="bg-white hover:bg-blue-50 transition-colors text-blue-800 px-4 py-2 rounded-full font-bold flex items-center gap-3 border border-blue-200 cursor-pointer shadow-sm">
        <span>🛒 Cart</span>
        <span className="bg-blue-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm shadow-sm">
          {cartCount}
        </span>
      </button>
    </nav>
  )
}