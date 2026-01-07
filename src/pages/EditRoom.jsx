// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { supabase } from "../supabaseClient";
// import { useAuth } from "../hooks/useAuth";
// import Navbar from "../components/Navbar";
// import { Upload, X } from "lucide-react";

// export default function EditRoom() {
//   const { id } = useParams();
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

//   const [existingImages, setExistingImages] = useState([]);
//   const [newImages, setNewImages] = useState([]);
//   const [newImageUrls, setNewImageUrls] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchRoom();
//   }, [id]);

//   const fetchRoom = async () => {
//     const { data, error } = await supabase
//       .from("rooms")
//       .select("*")
//       .eq("id", id)
//       .single();

//     if (error) {
//       console.error("Error fetching room:", error);
//       navigate("/my-rooms");
//       return;
//     }

//     if (data.user_id !== user.id) {
//       alert("You can only edit your own rooms");
//       navigate("/my-rooms");
//       return;
//     }

//     setFormData({
//       title: data.title,
//       location: data.location,
//       rent_price: data.rent_price,
//       property_type: data.property_type,
//       tenant_preference: data.tenant_preference,
//       contact_number: data.contact_number,
//       description: data.description || "",
//     });
//     setExistingImages(data.images || []);
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleNewImageChange = (e) => {
//     const files = Array.from(e.target.files);
//     setNewImages((prev) => [...prev, ...files]);

//     files.forEach((file) => {
//       const url = URL.createObjectURL(file);
//       setNewImageUrls((prev) => [...prev, url]);
//     });
//   };

//   const removeExistingImage = async (index) => {
//     const imageUrl = existingImages[index];
//     const path = imageUrl.split("/").slice(-2).join("/");

//     await supabase.storage.from("room-images").remove([path]);

//     setExistingImages((prev) => prev.filter((_, i) => i !== index));
//   };

//   const removeNewImage = (index) => {
//     setNewImages((prev) => prev.filter((_, i) => i !== index));
//     URL.revokeObjectURL(newImageUrls[index]);
//     setNewImageUrls((prev) => prev.filter((_, i) => i !== index));
//   };

//   const uploadNewImages = async () => {
//     const uploadedUrls = [];

//     for (const image of newImages) {
//       const fileExt = image.name.split(".").pop();
//       const fileName = `${Math.random()}.${fileExt}`;
//       const filePath = `${user.id}/${fileName}`;

//       const { error: uploadError } = await supabase.storage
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
//       const uploadedImageUrls = await uploadNewImages();
//       const allImages = [...existingImages, ...uploadedImageUrls];

//       const { error: updateError } = await supabase
//         .from("rooms")
//         .update({
//           ...formData,
//           rent_price: parseInt(formData.rent_price),
//           images: allImages,
//         })
//         .eq("id", id);

//       if (updateError) throw updateError;

//       navigate("/my-rooms");
//     } catch (err) {
//       setError(err.message);
//       setLoading(false);
//     }
//   };

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
//         <div className="max-w-2xl mx-auto px-4 py-8 text-center">
//           <h2 className="text-2xl font-bold mb-4">
//             Please login to edit rooms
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

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />

//       <div className="max-w-2xl mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-6">Edit Room</h1>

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
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Existing Images
//             </label>
//             {existingImages.length > 0 ? (
//               <div className="grid grid-cols-3 gap-4 mb-4">
//                 {existingImages.map((url, index) => (
//                   <div key={index} className="relative">
//                     <img
//                       src={url}
//                       alt={`Existing ${index + 1}`}
//                       className="w-full h-32 object-cover rounded"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removeExistingImage(index)}
//                       className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
//                     >
//                       <X size={16} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-gray-500 text-sm mb-4">No existing images</p>
//             )}
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Add New Images
//             </label>
//             <div className="border-2 border-dashed rounded-lg p-4">
//               <input
//                 type="file"
//                 accept="image/*"
//                 multiple
//                 onChange={handleNewImageChange}
//                 className="hidden"
//                 id="image-upload"
//               />
//               <label
//                 htmlFor="image-upload"
//                 className="flex flex-col items-center cursor-pointer"
//               >
//                 <Upload size={48} className="text-gray-400 mb-2" />
//                 <span className="text-sm text-gray-600">
//                   Click to upload new images
//                 </span>
//               </label>
//             </div>

//             {newImageUrls.length > 0 && (
//               <div className="grid grid-cols-3 gap-4 mt-4">
//                 {newImageUrls.map((url, index) => (
//                   <div key={index} className="relative">
//                     <img
//                       src={url}
//                       alt={`New ${index + 1}`}
//                       className="w-full h-32 object-cover rounded"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removeNewImage(index)}
//                       className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
//                     >
//                       <X size={16} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="flex gap-4">
//             <button
//               type="button"
//               onClick={() => navigate("/my-rooms")}
//               className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 font-medium"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
//             >
//               {loading ? "Updating..." : "Update Room"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/Navbar";
import { Upload, X } from "lucide-react";

export default function EditRoom() {
  const { id } = useParams();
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

  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [newImageUrls, setNewImageUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const fetchRoom = async () => {
    const { data, error } = await supabase
      .from("rooms")
      .select("*")
      .eq("id", id)
      .single();

    if (error || data.user_id !== user.id) {
      navigate("/my-rooms");
      return;
    }

    setFormData({
      title: data.title,
      location: data.location,
      rent_price: data.rent_price,
      property_type: data.property_type,
      tenant_preference: data.tenant_preference,
      contact_number: data.contact_number,
      description: data.description || "",
    });
    setExistingImages(data.images || []);
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleNewImageChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages((p) => [...p, ...files]);
    files.forEach((f) =>
      setNewImageUrls((p) => [...p, URL.createObjectURL(f)])
    );
  };

  const removeExistingImage = async (index) => {
    const path = existingImages[index].split("/").slice(-2).join("/");
    await supabase.storage.from("room-images").remove([path]);
    setExistingImages((p) => p.filter((_, i) => i !== index));
  };

  const removeNewImage = (index) => {
    URL.revokeObjectURL(newImageUrls[index]);
    setNewImages((p) => p.filter((_, i) => i !== index));
    setNewImageUrls((p) => p.filter((_, i) => i !== index));
  };

  const uploadNewImages = async () => {
    const urls = [];
    for (const img of newImages) {
      const ext = img.name.split(".").pop();
      const path = `${user.id}/${Math.random()}.${ext}`;
      const { error } = await supabase.storage
        .from("room-images")
        .upload(path, img);
      if (error) continue;
      const {
        data: { publicUrl },
      } = supabase.storage.from("room-images").getPublicUrl(path);
      urls.push(publicUrl);
    }
    return urls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const uploaded = await uploadNewImages();
      const { error } = await supabase
        .from("rooms")
        .update({
          ...formData,
          rent_price: parseInt(formData.rent_price),
          images: [...existingImages, ...uploaded],
        })
        .eq("id", id);

      if (error) throw error;
      navigate("/my-rooms");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="page-content">
          <div className="container text-center">
            <h2 className="page-title mb-4">Please login to edit rooms</h2>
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

  return (
    <>
      <Navbar />

      <div className="page-content">
        <div className="container">
          <div className="page-header">
            <h1 className="page-title">Edit Room</h1>
            <p className="page-subtitle">Update your room details</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="card">
            <div className="card-body">
              {[
                ["Title", "title"],
                ["Location", "location"],
                ["Rent (₹/month)", "rent_price", "number"],
                ["Contact Number", "contact_number"],
              ].map(([label, name, type]) => (
                <div className="form-group" key={name}>
                  <label className="form-label">{label} *</label>
                  <input
                    type={type || "text"}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              ))}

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
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-textarea"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Existing Images</label>
                {existingImages.length ? (
                  <div className="image-preview-grid">
                    {existingImages.map((url, i) => (
                      <div key={i} className="image-preview-item">
                        <img src={url} alt="" />
                        <button
                          type="button"
                          className="image-preview-remove"
                          onClick={() => removeExistingImage(i)}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="form-help">No existing images</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Add New Images</label>
                <div className="image-upload-container">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    hidden
                    id="image-upload"
                    onChange={handleNewImageChange}
                  />
                  <label htmlFor="image-upload">
                    <Upload size={40} />
                    <p className="mt-2">Click to upload new images</p>
                  </label>
                </div>

                {newImageUrls.length > 0 && (
                  <div className="image-preview-grid">
                    {newImageUrls.map((url, i) => (
                      <div key={i} className="image-preview-item">
                        <img src={url} alt="" />
                        <button
                          type="button"
                          className="image-preview-remove"
                          onClick={() => removeNewImage(i)}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/my-rooms")}
                  className="btn btn-secondary w-full"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full"
                >
                  {loading ? "Updating..." : "Update Room"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
