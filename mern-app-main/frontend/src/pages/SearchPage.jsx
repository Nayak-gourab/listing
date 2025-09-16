import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [allProducts, setAllProducts] = useState([])
  const [results, setResults] = useState([])


  useEffect(() => {
    axios.get('http://localhost:8009/listing/show')
      .then(res => setAllProducts(res.data))
      .catch(err => console.error(err))
  }, [])

  const handleSearch = () => {
    const filteredResults = allProducts.filter(product =>
      product.itemName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setResults(filteredResults)
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Search Products</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter product name"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-full bg-white"
        />
        <button onClick={handleSearch} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Search
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
        {results.map(product => (
          <Link key={product._id} to={`/product/${product._id}`} className="border p-2 rounded shadow hover:bg-gray-900">
            <img src={product.imageName} alt={product.name} className="h-40 object-cover w-full" />
            <h2 className="text-lg font-semibold mt-2">{product.itemName}</h2>
            <p className="text-sm">Price: ₹{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SearchPage