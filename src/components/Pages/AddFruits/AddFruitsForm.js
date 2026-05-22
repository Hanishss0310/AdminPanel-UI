import React, { useEffect, useState } from 'react';
import { FaEdit } from 'react-icons/fa';

export default function ProductListWithEdit() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingPrice, setEditingPrice] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔹 Add product form state
  const [formData, setFormData] = useState({
    name: '',
    weight: '',
    pieces: '',
    boxWeight: '',
    boxPrice: '',
    rating: '',
    quantity: '',
    image: null,
  });

  const API_BASE = 'http://localhost:4000';
  const IMAGE_BASE_URL = 'http://localhost:4000/uploads/';

  // ================= FETCH PRODUCTS =================
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/products`);
      const data = await res.json();
      setProducts(data.reverse());
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= ADD PRODUCT =================
  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      alert('❌ Image is required');
      return;
    }

    // ✅ FIX: Safe quantity handling
    const quantityArray = formData.quantity
      .split(',')
      .map(q => q.trim())
      .filter(q => q !== '');

    if (quantityArray.length === 0) {
      alert('❌ Enter at least one quantity (eg: 10kg,20kg)');
      return;
    }

    const form = new FormData();
    form.append('name', formData.name);
    form.append('weight', formData.weight);
    form.append('pieces', formData.pieces);
    form.append('boxWeight', formData.boxWeight);
    form.append('boxPrice', formData.boxPrice);
    form.append('rating', formData.rating);
    form.append('quantity', JSON.stringify(quantityArray)); // ✅ IMPORTANT
    form.append('image', formData.image);

    try {
      const res = await fetch(`${API_BASE}/api/products`, {
        method: 'POST',
        body: form,
      });

      const result = await res.json();

      if (!res.ok) {
        console.error(result);
        alert('❌ Failed to add product');
        return;
      }

      alert('✅ Fruit added successfully');

      // reset form
      setFormData({
        name: '',
        weight: '',
        pieces: '',
        boxWeight: '',
        boxPrice: '',
        rating: '',
        quantity: '',
        image: null,
      });

      fetchProducts();
    } catch (err) {
      console.error('Add error:', err);
      alert('❌ Server error');
    }
  };

  // ================= EDIT PRICE =================
  const handleEditClick = (id, price) => {
    setEditingId(id);
    setEditingPrice(price);
  };

  const handleUpdatePrice = async (id) => {
    if (!editingPrice || isNaN(editingPrice)) {
      alert('❌ Enter valid price');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ boxPrice: editingPrice }),
      });

      if (res.ok) {
        alert('✅ Price updated');
        setEditingId(null);
        fetchProducts();
      } else {
        alert('❌ Update failed');
      }
    } catch (err) {
      console.error(err);
      alert('❌ Error updating price');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto p-4">

      {/* ================= ADD PRODUCT FORM ================= */}
      <h2 className="text-2xl font-bold mb-4">Add Fruit</h2>

      <form
        onSubmit={handleAddProduct}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 bg-white p-4 rounded shadow"
      >
        <input
          placeholder="Name"
          required
          className="border p-2"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />

        <input
          placeholder="Weight"
          className="border p-2"
          value={formData.weight}
          onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
        />

        <input
          placeholder="Pieces"
          className="border p-2"
          value={formData.pieces}
          onChange={(e) => setFormData({ ...formData, pieces: e.target.value })}
        />

        <input
          placeholder="Box Weight"
          className="border p-2"
          value={formData.boxWeight}
          onChange={(e) => setFormData({ ...formData, boxWeight: e.target.value })}
        />

        <input
          placeholder="Box Price"
          required
          className="border p-2"
          value={formData.boxPrice}
          onChange={(e) => setFormData({ ...formData, boxPrice: e.target.value })}
        />

        <input
          placeholder="Rating"
          className="border p-2"
          value={formData.rating}
          onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
        />

        <input
          placeholder="Quantities (eg: 10kg,20kg)"
          className="border p-2"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        />

        <input
          type="file"
          required
          className="border p-2"
          onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
        />

        <button className="bg-green-600 text-white py-2 rounded md:col-span-3">
          Add Fruit
        </button>
      </form>

      {/* ================= PRODUCT LIST ================= */}
      <h2 className="text-2xl font-bold mb-6">Fruit Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((item) => (
          <div key={item._id} className="border rounded-lg shadow p-4 bg-white">
            <img
              src={`${IMAGE_BASE_URL}${item.image}`}
              alt={item.name}
              className="w-full h-48 object-cover rounded mb-3"
            />

            <h3 className="text-lg font-semibold">{item.name}</h3>

            <div className="flex items-center mt-3">
              <span className="font-medium">Box Price:</span>

              {editingId === item._id ? (
                <>
                  <input
                    type="number"
                    value={editingPrice}
                    onChange={(e) => setEditingPrice(e.target.value)}
                    className="ml-2 border px-2 py-1 w-24"
                  />
                  <button
                    onClick={() => handleUpdatePrice(item._id)}
                    className="ml-2 text-green-600"
                    disabled={loading}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span className="ml-2 text-blue-600">₹{item.boxPrice}</span>
                  <button
                    onClick={() => handleEditClick(item._id, item.boxPrice)}
                    className="ml-3 text-yellow-600"
                  >
                    <FaEdit />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
