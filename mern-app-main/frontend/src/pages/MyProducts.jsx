import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyProducts = () => {
  const { token } = useContext(AuthContext);
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await axios.get('http://localhost:8009/listing/my', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setListings(res.data);
      } catch (err) {
        console.error('Error fetching user listings:', err);
      }
    };
    fetchListings();
  }, [token]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8009/listing/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setListings(listings.filter(item => item._id !== id));
    } catch (err) {
      console.error('Error deleting listing:', err);
    }
  };

  return (
    <div className="p-6 min-h-screenbg-gradient-to-r from-black to-indigo-600">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">My Products</h1>
        <button
          onClick={() => navigate('/add')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-200"
        >
          + Add Listing
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((item) => (
          <div
            key={item._id}
            className="bg-zinc-900 text-white rounded-2xl overflow-hidden shadow-md hover:bg-zinc-800 transition duration-200"
          >
            <img
              src={item.imageName}
              alt={item.itemName}
              className="w-full h-52 object-cover"
            />
            <div className="p-5 space-y-2 text-left">
              <h3 className="text-xl font-bold">{item.itemName}</h3>
              <p><span className="font-semibold">Category:</span> {item.category}</p>
              <p><span className="font-semibold">Description:</span> {item.description}</p>
              <p><span className="font-semibold">Condition:</span> {item.condition}</p>
              <p><span className="font-semibold">Price:</span> ₹{item.price}</p>
              <p>
                <span className="font-semibold">Status:</span>{' '}
                <span className={item.status === 'Sold' ? 'text-red-400' : 'text-green-400'}>
                  {item.status}
                </span>
              </p>

              <div className="mt-4 flex justify-between">
                <button
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded transition duration-200"
                  onClick={() => navigate(`/add/${item._id}`)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded transition duration-200"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {listings.length === 0 && (
        <div className="text-center text-gray-400 mt-10 text-lg">
          You haven't added any products yet.
        </div>
      )}
    </div>
  );
};

export default MyProducts;
