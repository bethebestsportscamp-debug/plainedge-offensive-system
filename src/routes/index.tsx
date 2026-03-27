import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { ProductAIAssistant } from '@/components/ProductAIAssistant'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-4 text-center">Our Products</h1>
      <p className="text-center text-gray-500 mb-16">
        Explore our collection — or ask the AI assistant for a recommendation.
      </p>
      <div className="max-w-7xl mx-auto">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`flex flex-col md:flex-row items-stretch gap-8 mb-32 ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="w-full md:w-[60%]">
              <Link
                to="/products/$productId"
                params={{
                  productId: product.id.toString(),
                }}
                className="block"
              >
                <div className="w-full aspect-[4/3]">
                  <div className="w-full h-full overflow-hidden rounded-2xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            </div>

            <div className="w-full md:w-[50%] md:my-12">
              <div className="rounded-2xl p-8 border">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                  {product.category}
                </p>
                <h2 className="text-2xl font-bold mb-3">{product.name}</h2>
                <p className="mb-4 leading-relaxed text-gray-600">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold">
                    ${product.price.toLocaleString()}
                  </div>
                  <Link
                    to="/products/$productId"
                    params={{ productId: product.id.toString() }}
                    className="px-5 py-2 bg-gray-900 text-white rounded-xl text-sm hover:bg-gray-700 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <ProductAIAssistant />
    </div>
  )
}
