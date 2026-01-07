// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { supabase } from "../supabaseClient";
// import { useAuth } from "../hooks/useAuth";
// import Navbar from "../components/Navbar";
// import { Upload, X } from "lucide-react";

// export default function AddRoom() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     title: "",
//     location: "",
//     rent_price: "",
//     property_type: "1 BHK",
//     tenant_preference: "Bachelor",
//     contact_number: "",
//     description: "",
//   });

//   const [images, setImages] = useState([]);
//   const [imageUrls, setImageUrls] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
//         <div className="max-w-2xl mx-auto px-4 py-8 text-center">
//           <h2 className="text-2xl font-bold mb-4">
//             Please login to add a room
//           </h2>
//           <button
//             onClick={() => navigate("/login")}
//             className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Go to Login
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files);
//     setImages((prev) => [...prev, ...files]);

//     // Create preview URLs
//     files.forEach((file) => {
//       const url = URL.createObjectURL(file);
//       setImageUrls((prev) => [...prev, url]);
//     });
//   };

//   const removeImage = (index) => {
//     setImages((prev) => prev.filter((_, i) => i !== index));
//     URL.revokeObjectURL(imageUrls[index]);
//     setImageUrls((prev) => prev.filter((_, i) => i !== index));
//   };

//   const uploadImages = async () => {
//     const uploadedUrls = [];

//     for (const image of images) {
//       const fileExt = image.name.split(".").pop();
//       const fileName = `${Math.random()}.${fileExt}`;
//       const filePath = `${user.id}/${fileName}`;

//       const { error: uploadError, data } = await supabase.storage
//         .from("room-images")
//         .upload(filePath, image);

//       if (uploadError) {
//         console.error("Upload error:", uploadError);
//         continue;
//       }

//       const {
//         data: { publicUrl },
//       } = supabase.storage.from("room-images").getPublicUrl(filePath);

//       uploadedUrls.push(publicUrl);
//     }

//     return uploadedUrls;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       // Upload images first
//       const uploadedImageUrls = await uploadImages();

//       // Insert room data
//       const { error: insertError } = await supabase.from("rooms").insert([
//         {
//           ...formData,
//           rent_price: parseInt(formData.rent_price),
//           user_id: user.id,
//           images: uploadedImageUrls,
//         },
//       ]);

//       if (insertError) throw insertError;

//       navigate("/");
//     } catch (err) {
//       setError(err.message);
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />

//       <div className="max-w-2xl mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-6">Add New Room</h1>

//         {error && (
//           <div className="bg-red-50 text-red-600 p-4 rounded mb-4">{error}</div>
//         )}

//         <form
//           onSubmit={handleSubmit}
//           className="bg-white rounded-lg shadow-md p-6 space-y-4"
//         >
//           <div>
//             <label className="block text-sm font-medium mb-2">Title *</label>
//             <input
//               type="text"
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g., Spacious 2 BHK in downtown"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">Location *</label>
//             <input
//               type="text"
//               name="location"
//               value={formData.location}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g., Koramangala, Bangalore"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Rent (₹/month) *
//             </label>
//             <input
//               type="number"
//               name="rent_price"
//               value={formData.rent_price}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g., 15000"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Property Type *
//             </label>
//             <select
//               name="property_type"
//               value={formData.property_type}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option>1 BHK</option>
//               <option>2 BHK</option>
//               <option>3 BHK</option>
//               <option>1 Bed</option>
//               <option>2 Bed</option>
//               <option>3 Bed</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Tenant Preference *
//             </label>
//             <select
//               name="tenant_preference"
//               value={formData.tenant_preference}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option>Bachelor</option>
//               <option>Family</option>
//               <option>Girls</option>
//               <option>Working Professional</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Contact Number *
//             </label>
//             <input
//               type="tel"
//               name="contact_number"
//               value={formData.contact_number}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g., 9876543210"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Description
//             </label>
//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               rows="4"
//               placeholder="Additional details about the room..."
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Room Images
//             </label>
//             <div className="border-2 border-dashed rounded-lg p-4">
//               <input
//                 type="file"
//                 accept="image/*"
//                 multiple
//                 onChange={handleImageChange}
//                 className="hidden"
//                 id="image-upload"
//               />
//               <label
//                 htmlFor="image-upload"
//                 className="flex flex-col items-center cursor-pointer"
//               >
//                 <Upload size={48} className="text-gray-400 mb-2" />
//                 <span className="text-sm text-gray-600">
//                   Click to upload images
//                 </span>
//               </label>
//             </div>

//             {imageUrls.length > 0 && (
//               <div className="grid grid-cols-3 gap-4 mt-4">
//                 {imageUrls.map((url, index) => (
//                   <div key={index} className="relative">
//                     <img
//                       src={url}
//                       alt={`Preview ${index + 1}`}
//                       className="w-full h-32 object-cover rounded"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removeImage(index)}
//                       className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
//                     >
//                       <X size={16} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
//           >
//             {loading ? "Adding Room..." : "Add Room"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/Navbar";
import { Upload, X } from "lucide-react";

export default function AddRoom() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent_price: "",
    property_type: "1 BHK",
    tenant_preference: "Bachelor",
    contact_number: "",
    description: "",
  });

  const [images, setImages] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="page-content">
          <div className="container text-center">
            <h2 className="page-title mb-4">Please login to add a room</h2>
            <button
              onClick={() => navigate("/login")}
              className="btn btn-primary"
            >
              Go to Login
            </button>
          </div>
        </div>
      </>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
    files.forEach((file) =>
      setImageUrls((prev) => [...prev, URL.createObjectURL(file)])
    );
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    URL.revokeObjectURL(imageUrls[index]);
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadImages = async () => {
    const uploadedUrls = [];
    for (const image of images) {
      const fileExt = image.name.split(".").pop();
      const filePath = `${user.id}/${Math.random()}.${fileExt}`;

      const { error } = await supabase.storage
        .from("room-images")
        .upload(filePath, image);

      if (error) continue;

      const {
        data: { publicUrl },
      } = supabase.storage.from("room-images").getPublicUrl(filePath);

      uploadedUrls.push(publicUrl);
    }
    return uploadedUrls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const uploadedImageUrls = await uploadImages();

      const { error } = await supabase.from("rooms").insert([
        {
          ...formData,
          rent_price: parseInt(formData.rent_price),
          user_id: user.id,
          images: uploadedImageUrls,
        },
      ]);

      if (error) throw error;
      navigate("/");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="page-content">
        <div className="container">
          <div className="page-header">
            <h1 className="page-title">Add New Room</h1>
            <p className="page-subtitle">
              Enter room details and upload images
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="card">
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Title *</label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Location *</label>
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Rent (₹/month) *</label>
                <input
                  type="number"
                  name="rent_price"
                  value={formData.rent_price}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Property Type *</label>
                <select
                  name="property_type"
                  value={formData.property_type}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>1 Bed</option>
                  <option>2 Bed</option>
                  <option>3 Bed</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Tenant Preference *</label>
                <select
                  name="tenant_preference"
                  value={formData.tenant_preference}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option>Bachelor</option>
                  <option>Family</option>
                  <option>Girls</option>
                  <option>Working Professional</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Number *</label>
                <input
                  name="contact_number"
                  value={formData.contact_number}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-textarea"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Room Images</label>

                <div className="image-upload-container">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    hidden
                    id="image-upload"
                  />
                  <label htmlFor="image-upload">
                    <Upload size={40} />
                    <p className="mt-2">Click to upload images</p>
                  </label>
                </div>

                {imageUrls.length > 0 && (
                  <div className="image-preview-grid">
                    {imageUrls.map((url, index) => (
                      <div key={index} className="image-preview-item">
                        <img src={url} alt="preview" />
                        <button
                          type="button"
                          className="image-preview-remove"
                          onClick={() => removeImage(index)}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? "Adding Room..." : "Add Room"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
