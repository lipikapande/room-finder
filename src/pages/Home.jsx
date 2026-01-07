// import { useEffect, useState } from "react";
// import { supabase } from "../supabaseClient";
// import RoomCard from "../components/RoomCard";
// import Navbar from "../components/Navbar";
// import { Search, SlidersHorizontal } from "lucide-react";

// export default function Home() {
//   const [rooms, setRooms] = useState([]);
//   const [filteredRooms, setFilteredRooms] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [searchLocation, setSearchLocation] = useState("");
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [propertyType, setPropertyType] = useState("All");
//   const [tenantPreference, setTenantPreference] = useState("All");
//   const [showFilters, setShowFilters] = useState(false);

//   useEffect(() => {
//     fetchRooms();
//   }, []);

//   useEffect(() => {
//     applyFilters();
//   }, [
//     rooms,
//     searchLocation,
//     minPrice,
//     maxPrice,
//     propertyType,
//     tenantPreference,
//   ]);

//   const fetchRooms = async () => {
//     const { data, error } = await supabase
//       .from("rooms")
//       .select("*")
//       .order("created_at", { ascending: false });

//     if (error) {
//       console.error("Error fetching rooms:", error);
//     } else {
//       setRooms(data || []);
//       setFilteredRooms(data || []);
//     }
//     setLoading(false);
//   };

//   const applyFilters = () => {
//     let filtered = [...rooms];

//     // Location filter
//     if (searchLocation.trim()) {
//       filtered = filtered.filter((room) =>
//         room.location.toLowerCase().includes(searchLocation.toLowerCase())
//       );
//     }

//     // Price filter
//     if (minPrice) {
//       filtered = filtered.filter(
//         (room) => room.rent_price >= parseInt(minPrice)
//       );
//     }
//     if (maxPrice) {
//       filtered = filtered.filter(
//         (room) => room.rent_price <= parseInt(maxPrice)
//       );
//     }

//     // Property type filter
//     if (propertyType !== "All") {
//       filtered = filtered.filter((room) => room.property_type === propertyType);
//     }

//     // Tenant preference filter
//     if (tenantPreference !== "All") {
//       filtered = filtered.filter(
//         (room) => room.tenant_preference === tenantPreference
//       );
//     }

//     setFilteredRooms(filtered);
//   };

//   const clearFilters = () => {
//     setSearchLocation("");
//     setMinPrice("");
//     setMaxPrice("");
//     setPropertyType("All");
//     setTenantPreference("All");
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />

//       <div className="max-w-7xl mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-6">Find Your Perfect Room</h1>

//         {/* Search Bar */}
//         <div className="bg-white rounded-lg shadow-md p-4 mb-6">
//           <div className="flex gap-4 items-center">
//             <div className="flex-1 relative">
//               <Search
//                 className="absolute left-3 top-3 text-gray-400"
//                 size={20}
//               />
//               <input
//                 type="text"
//                 placeholder="Search by location (e.g., Bangalore, Mumbai...)"
//                 value={searchLocation}
//                 onChange={(e) => setSearchLocation(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//             >
//               <SlidersHorizontal size={20} />
//               Filters
//             </button>
//           </div>

//           {/* Filter Panel */}
//           {showFilters && (
//             <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-4 gap-4">
//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Min Price (₹)
//                 </label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 5000"
//                   value={minPrice}
//                   onChange={(e) => setMinPrice(e.target.value)}
//                   className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Max Price (₹)
//                 </label>
//                 <input
//                   type="number"
//                   placeholder="e.g., 20000"
//                   value={maxPrice}
//                   onChange={(e) => setMaxPrice(e.target.value)}
//                   className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Property Type
//                 </label>
//                 <select
//                   value={propertyType}
//                   onChange={(e) => setPropertyType(e.target.value)}
//                   className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option>All</option>
//                   <option>1 BHK</option>
//                   <option>2 BHK</option>
//                   <option>3 BHK</option>
//                   <option>1 Bed</option>
//                   <option>2 Bed</option>
//                   <option>3 Bed</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium mb-2">
//                   Tenant Preference
//                 </label>
//                 <select
//                   value={tenantPreference}
//                   onChange={(e) => setTenantPreference(e.target.value)}
//                   className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option>All</option>
//                   <option>Bachelor</option>
//                   <option>Family</option>
//                   <option>Girls</option>
//                   <option>Working Professional</option>
//                 </select>
//               </div>

//               <div className="md:col-span-4 flex justify-end">
//                 <button
//                   onClick={clearFilters}
//                   className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Results Count */}
//         <div className="mb-4 text-gray-600">
//           Showing {filteredRooms.length} room
//           {filteredRooms.length !== 1 ? "s" : ""}
//         </div>

//         {/* Rooms Grid */}
//         {loading ? (
//           <div className="text-center py-12">Loading rooms...</div>
//         ) : filteredRooms.length === 0 ? (
//           <div className="text-center py-12 text-gray-500">
//             {rooms.length === 0
//               ? "No rooms available yet. Be the first to add one!"
//               : "No rooms match your filters. Try adjusting your search."}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredRooms.map((room) => (
//               <RoomCard key={room.id} room={room} />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import RoomCard from "../components/RoomCard";
import Navbar from "../components/Navbar";
import { Search, SlidersHorizontal } from "lucide-react";

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchLocation, setSearchLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [tenantPreference, setTenantPreference] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [
    rooms,
    searchLocation,
    minPrice,
    maxPrice,
    propertyType,
    tenantPreference,
  ]);

  const fetchRooms = async () => {
    const { data } = await supabase
      .from("rooms")
      .select("*")
      .order("created_at", { ascending: false });

    setRooms(data || []);
    setFilteredRooms(data || []);
    setLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...rooms];

    if (searchLocation.trim()) {
      filtered = filtered.filter((room) =>
        room.location.toLowerCase().includes(searchLocation.toLowerCase())
      );
    }

    if (minPrice)
      filtered = filtered.filter(
        (room) => room.rent_price >= parseInt(minPrice)
      );

    if (maxPrice)
      filtered = filtered.filter(
        (room) => room.rent_price <= parseInt(maxPrice)
      );

    if (propertyType !== "All")
      filtered = filtered.filter((room) => room.property_type === propertyType);

    if (tenantPreference !== "All")
      filtered = filtered.filter(
        (room) => room.tenant_preference === tenantPreference
      );

    setFilteredRooms(filtered);
  };

  const clearFilters = () => {
    setSearchLocation("");
    setMinPrice("");
    setMaxPrice("");
    setPropertyType("All");
    setTenantPreference("All");
  };

  return (
    <>
      <Navbar />

      <div className="page-content">
        <div className="container">
          <div className="page-header">
            <h1 className="page-title">Find Your Perfect Room</h1>
            <p className="page-subtitle">
              Search rooms by location, price, and preferences
            </p>
          </div>

          <div className="filter-container">
            <div className="flex gap-4 items-center">
              <div className="flex-1 relative">
                <Search
                  size={18}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "12px",
                    transform: "translateY(-50%)",
                  }}
                />
                <input
                  type="text"
                  placeholder="Search by location"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: "2.5rem" }}
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn btn-primary"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
            </div>

            {showFilters && (
              <div className="filter-grid mt-4">
                <div className="form-group">
                  <label className="form-label">Min Price (₹)</label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Max Price (₹)</label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Property Type</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="form-select"
                  >
                    <option>All</option>
                    <option>1 BHK</option>
                    <option>2 BHK</option>
                    <option>3 BHK</option>
                    <option>1 Bed</option>
                    <option>2 Bed</option>
                    <option>3 Bed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Tenant Preference</label>
                  <select
                    value={tenantPreference}
                    onChange={(e) => setTenantPreference(e.target.value)}
                    className="form-select"
                  >
                    <option>All</option>
                    <option>Bachelor</option>
                    <option>Family</option>
                    <option>Girls</option>
                    <option>Working Professional</option>
                  </select>
                </div>

                <div className="flex justify-between gap-4">
                  <button onClick={clearFilters} className="btn btn-outline">
                    Clear Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mb-4">
            Showing {filteredRooms.length} room
            {filteredRooms.length !== 1 ? "s" : ""}
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No rooms found</div>
              <div className="empty-state-text">
                Try adjusting your filters or check back later.
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 grid-cols-sm-2 grid-cols-lg-3">
              {filteredRooms.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
