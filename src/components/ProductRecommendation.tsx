import { Link } from '@tanstack/react-router'
import type { Product } from '@/data/products'

interface ProductRecommendationProps {
  product: Product
  reason: string
}

export function ProductRecommendation({ product, reason }: ProductRecommendationProps) {
  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden mt-2">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-32 object-cover"
      />
      <div className="p-3">
        <p className="text-xs text-gray-500 mb-1">{reason}</p>
        <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
        <p className="text-xs text-gray-600 mb-2 line-clamp-2">{product.shortDescription}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-sm">${product.price.toLocaleString()}</span>
          <Link
            to="/products/$productId"
            params={{ productId: product.id.toString() }}
            className="text-xs px-3 py-1 bg-gray-900 text-white rounded-full hover:bg-gray-700 transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  )
}
