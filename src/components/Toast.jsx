export default function Toast({ message, onClose }) {
  if (!message) return null; 

  return (
    <div 
      onClick={onClose}
      className="fixed bottom-6 right-6 z-[70] bg-gray-900 hover:bg-red-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border-l-4 border-green-500 hover:border-red-600 animate-slide-up cursor-pointer transition-colors group"
      title="Click to close"
    >
      <span className="text-green-400 group-hover:hidden">✓</span>
      <span className="text-white hidden group-hover:block font-bold">✕</span>
      <p className="text-sm font-semibold pr-4 line-clamp-1 max-w-[250px]">{message}</p>
    </div>
  )
}