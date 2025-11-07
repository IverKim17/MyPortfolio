import { useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X } from "lucide-react"

 function Navbar() {
  const [open, setOpen] = useState(false)

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Projects", path: "/projects" },
    { label: "Contact", path: "/contact" },
  ]

  return (
    <header
      className="w-full fixed top-0 left-0 z-50
                 bg-gradient-to-r from-gray-900 via-purple-950 to-gray-900
                 border-b border-purple-700/40
                 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.25)]"
    >
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold 
                     bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 
                     bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]"
        >
          MyPortfolio
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="relative font-medium text-gray-300 hover:text-transparent 
                         hover:bg-gradient-to-r hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 
                         hover:bg-clip-text transition-all duration-300"
            >
              {item.label}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-gray-300 hover:text-purple-400 transition"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="md:hidden backdrop-blur-lg 
                     bg-gradient-to-b from-gray-900/95 via-purple-950/90 to-gray-900/95
                     border-t border-purple-700/40 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
        >
          <nav className="flex flex-col space-y-4 py-4 px-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setOpen(false)}
                className="text-gray-300 hover:text-transparent hover:bg-gradient-to-r 
                           hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 
                           hover:bg-clip-text font-medium transition-all"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar