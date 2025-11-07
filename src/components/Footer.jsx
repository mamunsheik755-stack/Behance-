import { ChevronDown } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      
      <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        
        {/* Footer Container */}
        <div className="flex justify-between gap-10 flex-wrap ">
          
          {/* Left Section - Dropdowns */}
          <div className="flex gap-6 flex-wrap ">
            
            {/* More Behance Dropdown */}
            <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap">
              <span>More Behance</span>
              <ChevronDown size={16} />
            </button>

            {/* Divider */}
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>

            {/* Language Dropdown */}
            <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap">
              <span>English</span>
              <ChevronDown size={16} />
            </button>
             {/* Center Section - Links */}
          <div className="flex gap-4 flex-wrap font-bold">
            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap"
            >
              TOU
            </a>

            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap"
            >
              Privacy
            </a>

            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap"
            >
              Community
            </a>

            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap"
            >
              Help
            </a>

            <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap"
            >
              Cookie preferences
            </a>
             <a 
              href="#" 
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm lg:text-base whitespace-nowrap"
            >
              Do not sell or share my personal information
            </a>
          </div>
          </div>

         
          {/* Right Section - Legal Text & Logo */}
          <div className="flex">

            {/* Adobe Logo */}
            <a 
              href="#" 
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors shrink-0"
            >
              
              <span className=" text-gray-700 text-sm lg:text-base">  <img src="/adobelogo.png" alt="logo" /> </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
 export default Footer