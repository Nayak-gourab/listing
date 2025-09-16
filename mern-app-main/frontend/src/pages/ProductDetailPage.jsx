import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8009/listing/show/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) {
    return (
      <div className="bg-black text-white flex items-center justify-center min-h-screen">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-black to-indigo-600 text-white min-h-screen py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto bg-zinc-900 rounded-2xl shadow-lg overflow-hidden">
        <div className="flex flex-col md:flex-row">
          
 
          <div className="md:w-1/2 p-6 flex flex-col items-center justify-center bg-zinc-800 relative">
          <button 
            onClick={() => navigate(-1)} 
            className="absolute top-4 left-4 px-4 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-black transition duration-300 cursor-pointer">
              ← Back
          </button>
            <img 
              src={product.imageName} 
              alt={product.itemName} 
              className="w-full h-[400px] object-contain rounded-lg mt-8"
            />
          </div>


          <div className="md:w-1/2 p-6 space-y-5 text-left">
            <h1 className="text-4xl font-extrabold text-blue-400">{product.itemName}</h1>
            <p className="text-lg"><span className="font-semibold">Seller:</span> {product.UserId?.name || 'Unknown'}</p>
            <p className="text-2xl font-bold text-green-400"><span className="font-semibold">Price:</span> ₹{product.price}</p>
            <p><span className="font-semibold">Category:</span> {product.category}</p>
            <p><span className="font-semibold">Condition:</span> {product.condition}</p>
            <p>
              <span className="font-semibold">Status:</span>{' '}
              <span className={product.status === 'Sold' ? 'text-red-400' : 'text-green-400'}>
                {product.status}
              </span>
            </p>
            <div>
              <p className="font-semibold mb-1">Description:</p>
              <p className="text-gray-300 whitespace-pre-wrap">{product.description}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
