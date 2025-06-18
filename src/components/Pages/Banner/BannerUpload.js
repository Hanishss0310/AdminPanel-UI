import React, { useState } from 'react';

function BannerUpload() {
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // ✅ Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      setMsg('❌ Only JPG, PNG, GIF, SVG files allowed.');
      return;
    }

    // ✅ Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setMsg('❌ File too large. Max 2MB allowed.');
      return;
    }

    const formData = new FormData();
    formData.append('banner', file);

    try {
      setLoading(true);
      setMsg('');

      const res = await fetch('https://api.366daysfruit.com/api/banner', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMsg('✅ Banner uploaded successfully!');
      } else {
        setMsg(`❌ Upload failed: ${data.error || 'Unknown server error'}`);
      }
    } catch (error) {
      console.error('❌ Upload error:', error);
      if (error.message.includes('Failed to fetch')) {
        setMsg('❌ Upload failed: Could not reach server. Check internet or CORS/HTTPS.');
      } else {
        setMsg(`❌ Upload failed: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <div className="flex items-center justify-center w-full">
        <label
          htmlFor="dropzone-file"
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-8 h-8 mb-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l-4-4m4 4l4-4"
              ></path>
            </svg>
            <p className="mb-2 text-sm text-gray-500">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">JPG, PNG, GIF, SVG up to 2MB</p>
          </div>
          <input
            id="dropzone-file"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>

      <div className="mt-4 text-center text-sm">
        {loading ? (
          <p className="text-blue-500 animate-pulse">Uploading...</p>
        ) : (
          msg && <p className={msg.startsWith('✅') ? 'text-green-600' : 'text-red-600'}>{msg}</p>
        )}
      </div>
    </div>
  );
}

export default BannerUpload;
