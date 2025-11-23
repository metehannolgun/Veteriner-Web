import { Heart } from 'lucide-react'
import React from 'react'
import { href } from 'react-router'

const Header = () => {
  const navigation = [
    { name: "Anasayfa",
      href: "/" 
    },
    { name: "Hizmetler",
      href: "/services",
    },
    {
      name: "Hakkımızda",
      href: "/about"
    },
    {
      name: "İletişim",
      href: "/contact"
    }
  ]
  return (
    <header className='bg-white shadow-lg sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
           <div className='flex justify-between items-center py-4'>
            {/*Icon and Text */}
            <a href='#' className='flex items-center gap-3'>
              <div className='bg-orange-500 rounded-full p-3'>
                <Heart color='white' />
              </div>
              <span className='text-2xl'>
                Vet
              </span>
            </a>

            {/* Desktop Navigation */}

            <nav>
              {navigation.map((item) => (
                <a key={item.href} href={item.href}
                className='px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                >
                {item.name}
                </a>
              ))}
            </nav>

            {/* Mobile Navigation */}
           </div>
        </div>
    </header>
  )
}

export default Header