import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

const AddAndUpdateListing = () => {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    itemName: '',
    category: 'Book',
    description: '',
    condition: 'Good',
    price: '',
    status: 'Available',
    image: null,
  });

  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (isEditing && token) {
      axios
        .get(`http://localhost:8009/listing/show/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const listing = res.data;
          setFormData({
            itemName: listing.itemName,
            category: listing.category,
            description: listing.description,
            condition: listing.condition,
            price: listing.price,
            status: listing.status,
            image: null,
          });
          setPreview(listing.imageName);
        })
        .catch((err) => console.error('Error loading listing:', err));
    }
  }, [id, isEditing, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert('Login required');

    try {
      if (isEditing) {
        const fieldData = {
          itemName: formData.itemName,
          category: formData.category,
          description: formData.description,
          condition: formData.condition,
          price: formData.price,
          status: formData.status,
        };

        await axios.put(`http://localhost:8009/listing/update/${id}`, fieldData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (formData.image) {
          const imageData = new FormData();
          imageData.append('imageName', formData.image);

          await axios.post(`http://localhost:8009/listing/update/image/${id}`, imageData, {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data',
            },
          });
        }

        // alert('Listing updated');
      } else {
        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
          if (key === 'image' && value) data.append('imageName', value);
          else data.append(key, value);
        });

        await axios.post('http://localhost:8009/listing/add', data, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        });

        alert('Listing created');
      }

      navigate('/myproducts');
    } catch (err) {
      console.error('Error submitting listing:', err);
      alert('Failed to submit listing');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-black to-indigo-600 text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-gray-900 p-8 rounded-2xl shadow-lg flex flex-col md:flex-row gap-8">
        

        <form onSubmit={handleSubmit} className="md:w-2/3 space-y-4">
  <h2 className="text-3xl font-bold mb-4">
    {isEditing ? 'Update Listing' : 'Add New Listing'}
  </h2>

  <div>
    <label className="block mb-1 font-medium">Item Name</label>
    <input
      type="text"
      name="itemName"
      value={formData.itemName}
      onChange={handleChange}
      className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
      required
    />
  </div>

  <div>
    <label className="block mb-1 font-medium">Category</label>
    <select
      name="category"
      value={formData.category}
      onChange={handleChange}
      className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
      required
    >
      <option>Book</option>
      <option>Engineering Equipment</option>
      <option>Stationery</option>
      <option>Electronics</option>
      <option>Sports Equipment</option>
      <option>Clothing</option>
      <option>Other</option>
    </select>
  </div>

  <div>
    <label className="block mb-1 font-medium">Description</label>
    <textarea
      name="description"
      value={formData.description}
      onChange={handleChange}
      rows={3}
      className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
      required
    />
  </div>

  <div>
    <label className="block mb-1 font-medium">Condition</label>
    <select
      name="condition"
      value={formData.condition}
      onChange={handleChange}
      className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
      required
    >
      <option>As New</option>
      <option>Good</option>
      <option>Poor</option>
    </select>
  </div>

  <div>
    <label className="block mb-1 font-medium">Price (₹)</label>
    <input
      type="number"
      name="price"
      value={formData.price}
      onChange={handleChange}
      className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
      required
    />
  </div>

  <div>
    <label className="block mb-1 font-medium">Status</label>
    <select
      name="status"
      value={formData.status}
      onChange={handleChange}
      className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
      required
    >
      <option>Available</option>
      <option>Sold</option>
    </select>
  </div>

  <button
    type="submit"
    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-300"
  >
    {isEditing ? 'Update Listing' : 'Add Listing'}
  </button>
</form>


        <div className="md:w-1/3 flex flex-col gap-4 items-center">
          <label className="text-lg font-medium">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="text-sm text-gray-300"
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-72 object-cover rounded shadow"
            />
          )}
        </div>

      </div>
    </div>
  );
};

export default AddAndUpdateListing;
