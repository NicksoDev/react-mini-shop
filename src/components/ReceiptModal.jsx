export default function ReceiptModal({ lastOrder, lastTotal, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[60] flex justify-center items-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center w-full max-w-xl animate-bounce-in relative">
        <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex justify-center items-center text-3xl mb-4 shadow-inner">✅</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Payment Successful!</h2>
        <p className="text-gray-500 text-sm mb-6">Your order is confirmed.</p>
        <div className="w-full bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
          <h3 className="text-sm font-bold text-gray-700 mb-3 border-b border-gray-200 pb-2">Order Summary</h3>
          <ul className="max-h-32 overflow-y-auto mb-3 space-y-2 pr-2">
            {lastOrder.map((item, index) => (
              <li key={index} className="flex justify-between text-sm">
                <span className="text-gray-600 line-clamp-1 pr-4">{item.title}</span>
                <span className="text-gray-800 font-semibold">${item.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-300">
            <span className="font-bold text-gray-800">Total Paid:</span>
            <span className="font-black text-green-600 text-lg">${lastTotal.toFixed(2)}</span>
          </div>
        </div>
        <button onClick={onClose} className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-xl transition-colors">
          Continue Shopping
        </button>
      </div>
    </div>
  )
}