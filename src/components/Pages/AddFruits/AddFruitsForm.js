import { useState } from "react";

const AddFruitForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    weight: "",
    pieces: "",
    boxWeight: "",
    boxPrice: "",
    rating: "",
    quantity: "1 kg",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    const response = await fetch("http://localhost:4000/api/fruits", {
      method: "POST",
      body: data,
    });

    if (!response.ok) {
      const errorText = await response.text(); // 🧠 instead of response.json()
      throw new Error(errorText || "Failed to add fruit");
    }

    alert("✅ Fruit added successfully!");
    setFormData({
      name: "",
      weight: "",
      pieces: "",
      boxWeight: "",
      boxPrice: "",
      rating: "",
      quantity: "1 kg",
      image: null,
    });
  } catch (error) {
    console.error("❌ Error submitting fruit:", error);
    alert("❌ Error adding fruit: " + error.message);
  }
};
  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Add Fruit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Fruit Name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded-md" required />
        <div className="flex flex-col sm:flex-row gap-4">
          <input type="text" name="weight" placeholder="Weight" value={formData.weight} onChange={handleChange} className="w-full p-2 border rounded-md" required />
          <input type="text" name="pieces" placeholder="Pieces" value={formData.pieces} onChange={handleChange} className="w-full p-2 border rounded-md" required />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <input type="text" name="boxWeight" placeholder="Box Weight" value={formData.boxWeight} onChange={handleChange} className="w-full p-2 border rounded-md" required />
          <input type="number" name="boxPrice" placeholder="Box Price" value={formData.boxPrice} onChange={handleChange} className="w-full p-2 border rounded-md" required />
        </div>
        <input type="number" name="rating" min="1" max="5" placeholder="Rating (1-5)" value={formData.rating} onChange={handleChange} className="w-full p-2 border rounded-md" required />
        <select name="quantity" value={formData.quantity} onChange={handleChange} className="w-full p-2 border rounded-md">
          <option value="1 kg">1 kg</option>
          <option value="5 kg">5 kg</option>
          <option value="10 kg">10 kg</option>
        </select>
        <input type="file" name="image" accept="image/*" onChange={handleChange} className="w-full p-2 border rounded-md" required />
        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition">Add Fruit</button>
      </form>
    </div>
  );
};

export default AddFruitForm;
