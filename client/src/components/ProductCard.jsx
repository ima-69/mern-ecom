const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-52 w-full object-cover transition hover:scale-105"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-600">{product.category}</p>
          <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
        </div>
        <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-slate-900">₹{product.price}</span>
            {product.countInStock > 0 ? (
              <p className="text-xs text-emerald-600">In stock</p>
            ) : (
              <p className="text-xs text-rose-500">Out of stock</p>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.countInStock === 0}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

