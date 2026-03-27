import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl tracking-tight">
          Product Company
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
            Products
          </Link>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            About
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
