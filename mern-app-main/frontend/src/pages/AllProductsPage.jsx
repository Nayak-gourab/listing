import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AllProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8009/listing/show')
      .then(res => {
        setProducts(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-r from-black to-indigo-600">
      <h1 className="text-3xl font-bold mb-8 text-white bg-black text-center border-4 rounded-lg p-2">All Available Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <Link
            key={product._id}
            to={`/product/${product._id}`}
            className="bg-gray-900 border border-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
          >
            <div className="h-60 w-full overflow-hidden flex items-center justify-center bg-black">
              <img
                src={product.imageName}
                alt={product.itemName}
                className="h-full w-full object-contain p-4"
              />
            </div>
            <div className="p-4 text-white text-center">
              <h2 className="text-xl font-semibold">{product.itemName}</h2>
              <p className="text-sm mt-1 text-gray-300">₹{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AllProductsPage;
