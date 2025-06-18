import React, { useEffect, useState } from 'react';
import { FaTrash } from 'react-icons/fa';

const AddFruitsForm = () => {
  const [fruit, setFruit] = useState({
    name: '',
    weight: '',
    pieces: '',
    boxWeight: '',
    boxPrice: '',
    rating: '',
    quantities: [''],
    imageFile: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [deletingId, setDeletingId] = useState(null);
  const IMAGE_BASE_URL = 'https://api.366daysfruit.com/uploads/';

  // Fetch existing fruits
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('https://api.366daysfruit.com/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFruit((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleQuantityChange = (index, value) => {
    const updated = [...fruit.quantities];
    updated[index] = value;
    setFruit((prev) => ({ ...prev, quantities: updated }));
  };

  const addQuantityField = () => {
    setFruit((prev) => ({ ...prev, quantities: [...prev.quantities, ''] }));
  };

  const removeQuantityField = (index) => {
    const updated = fruit.quantities.filter((_, i) => i !== index);
    setFruit((prev) => ({ ...prev, quantities: updated }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFruit((prev) => ({ ...prev, imageFile: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const hasValidQuantities = fruit.quantities.some((q) => q.trim() !== '');
    if (!hasValidQuantities) {
      alert('❌ Please enter at least one quantity.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('name', fruit.name);
    formData.append('weight', fruit.weight);
    formData.append('pieces', fruit.pieces);
    formData.append('boxWeight', fruit.boxWeight);
    formData.append('boxPrice', fruit.boxPrice);
    formData.append('rating', fruit.rating);
    formData.append('quantity', JSON.stringify(fruit.quantities));
    if (fruit.imageFile) {
      formData.append('image', fruit.imageFile);
    }

    try {
      const res = await fetch('https://api.366daysfruit.com/api/products', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(`❌ Failed to add fruit: ${data.error || 'Unknown error'}`);
      } else {
        alert('✅ Fruit added successfully!');
        setFruit({
          name: '',
          weight: '',
          pieces: '',
          boxWeight: '',
          boxPrice: '',
          rating: '',
          quantities: [''],
          imageFile: null,
        });
        setImagePreview(null);
        fetchProducts(); // Refresh list
      }
    } catch (err) {
      alert('❌ Failed to connect to server. Please check your internet or server status.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE Function
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this fruit?')) return;

    try {
      setDeletingId(id);
      const res = await fetch(`https://api.366daysfruit.com/api/products/${id}`, {
        method: 'DELETE',
      });

      const result = await res.json();

      if (res.ok) {
        alert('✅ Fruit deleted');
        fetchProducts(); // Refresh list
      } else {
        alert(`❌ Delete failed: ${result.error}`);
      }
    } catch (err) {
      console.error('Error deleting fruit:', err);
      alert('❌ Error deleting fruit');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-6">
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Add New Fruit</h2>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Form Inputs */}
          {['name', 'weight', 'pieces', 'boxWeight', 'boxPrice', 'rating'].map((field) => (
            <input
              key={field}
              type={field === 'boxPrice' || field === 'rating' ? 'number' : 'text'}
              name={field}
              value={fruit[field]}
              onChange={handleChange}
              required
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="p-3 border rounded w-full"
            />
          ))}
        </div>

        {/* Quantity Fields */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">Quantities</label>
          {fruit.quantities.map((qty, index) => (
            <div key={index} className="flex items-center gap-2 mb-2">
              <input
                type="text"
                value={qty}
                onChange={(e) => handleQuantityChange(index, e.target.value)}
                placeholder="e.g. 1kg"
                className="p-2 border rounded w-full"
                required
              />
              {fruit.quantities.length > 1 && (
                <button type="button" onClick={() => removeQuantityField(index)} className="text-red-500 text-lg font-bold">×</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addQuantityField} className="text-green-600 mt-1 hover:underline">
            + Add more quantity
          </button>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">Product Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} required className="w-full" />
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="mt-4 w-40 h-40 object-cover rounded border" />
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded transition duration-300"
        >
          {loading ? 'Submitting...' : 'Add Fruit'}
        </button>
      </form>

      {/* ✅ Fruits List with Delete */}
      <h3 className="text-xl font-semibold mt-10 mb-4">All Fruits</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((item) => (
          <div key={item._id} className="p-4 border rounded shadow-sm bg-gray-50">
            <img src={`${IMAGE_BASE_URL}${item.image}`} alt={item.name} className="h-40 w-full object-cover rounded mb-2" />
            <h4 className="font-bold">{item.name}</h4>
            <p className="text-sm text-gray-600">{item.weight}</p>
            <p className="text-sm text-gray-600">₹{item.boxPrice}</p>
            <button
              onClick={() => handleDeleteProduct(item._id)}
              className="mt-2 text-red-600 text-sm flex items-center gap-1 hover:underline"
              disabled={deletingId === item._id}
            >
              <FaTrash /> {deletingId === item._id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddFruitsForm;
