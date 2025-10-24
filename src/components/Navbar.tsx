import { ChevronDown } from "lucide-react"; 

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-20 py-4 border-b-gray-100 shadow-sm bg-white text-sm text-gray-600">
    
      <div className="flex items-center space-x-10 gap-12">

        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500" />
          <span className="font-semibold text-gray-800 text-lg">Logo</span>
        </div>

    
        <ul className="hidden md:flex items-center space-x-8 text-gray-600 font-medium">
          <li><a href="#" className="hover:text-gray-900">Home</a></li>

           <li className="flex items-center space-x-1 hover:text-gray-900 cursor-pointer">
            <span>Products</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </li>
          <li className="flex items-center space-x-1 hover:text-gray-900 cursor-pointer">
            <span>Resources</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </li>
          <li><a href="#" className="hover:text-gray-900">Pricing</a></li>
        </ul>
      </div>

      
      <div className="flex items-center space-x-4">
        <button className="text-gray-700 hover:text-gray-900 font-medium">Log in</button>
        <button className="bg-purple-600 text-white px-5 py-2 rounded-md hover:bg-purple-700 font-medium">
          Sign up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

