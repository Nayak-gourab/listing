import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';
import debounce from 'lodash.debounce';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleSearch = debounce(async (value) => {
    if (!value.trim()) return setResults([]);

    try {
      const res = await axios.get(`http://localhost:8009/listing/search?q=${value}`);
      setResults(res.data);
      setShowDropdown(true);
    } catch (err) {
      console.error('Search error:', err);
      setResults([]);
    }
  }, 300);

  useEffect(() => {
    handleSearch(query);
    return () => handleSearch.cancel();
  }, [query]);

  const handleResultClick = (id) => {
    setQuery('');
    setResults([]);
    setShowDropdown(false);
    navigate(`/product/${id}`);
  };

  return (
    <nav className="bg-black text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        

      <div className="flex gap-6 items-center">
      {user && (
        <Link to="/myproducts" className="hover:text-blue-400 font-medium">
         My Products
        </Link>
     )}
      </div>



        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-extrabold text-white">🛒 Trade</Link>


          <div className="relative w-64">
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query && setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
              className="w-full px-3 py-1 rounded bg-black text-white border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
            />
            {showDropdown && results.length > 0 && (
              <ul className="absolute z-20 bg-white text-black w-full mt-1 rounded shadow-lg max-h-60 overflow-y-auto">
                {results.map((item) => (
                  <li
                    key={item._id}
                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                    onClick={() => handleResultClick(item._id)}
                  >
                    {item.itemName}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        
        <div className="flex gap-4 items-center">
          {!user ? (
            <Link to="/login" className="hover:text-green-400 font-medium">Login</Link>
          ) : (
            <>
              <span className="text-sm text-gray-300 hidden sm:inline">Welcome, {user.name}</span>
              <button 
                onClick={logout} 
                className="hover:text-red-400 font-medium"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
