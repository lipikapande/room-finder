// import { MapPin, IndianRupee, Home, Users, Phone } from "lucide-react";

// export default function RoomCard({ room }) {
//   return (
//     <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
//       <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
//         {room.images && room.images.length > 0 ? (
//           <img
//             src={room.images[0]}
//             alt={room.title}
//             className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
//           />
//         ) : (
//           <div className="w-full h-full flex items-center justify-center text-gray-400">
//             <Home size={80} strokeWidth={1} />
//           </div>
//         )}
//         <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md">
//           <div className="flex items-center gap-1 text-green-600 font-bold">
//             <IndianRupee size={16} />
//             <span>{room.rent_price.toLocaleString()}</span>
//           </div>
//         </div>
//       </div>

//       <div className="p-5">
//         <h3 className="text-xl font-bold mb-3 text-gray-800 line-clamp-1">
//           {room.title}
//         </h3>

//         <div className="flex items-center gap-2 text-gray-600 mb-3">
//           <MapPin size={18} className="text-blue-600 flex-shrink-0" />
//           <span className="line-clamp-1">{room.location}</span>
//         </div>

//         <div className="flex flex-wrap gap-2 mb-3">
//           <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-lg font-medium border border-blue-200">
//             {room.property_type}
//           </span>
//           <span className="px-3 py-1.5 bg-purple-50 text-purple-700 text-sm rounded-lg font-medium border border-purple-200 flex items-center gap-1">
//             <Users size={14} />
//             {room.tenant_preference}
//           </span>
//         </div>

//         <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
//           <Phone size={16} className="text-green-600" />
//           <span className="font-medium">{room.contact_number}</span>
//         </div>
//       </div>
//     </div>
//   );
// }

import { MapPin, IndianRupee, Home, Users, Phone } from "lucide-react";

export default function RoomCard({ room }) {
  return (
    <div className="card">
      <div className="relative">
        {room.images && room.images.length > 0 ? (
          <img src={room.images[0]} alt={room.title} className="card-image" />
        ) : (
          <div className="card-image flex items-center justify-center">
            <Home size={64} />
          </div>
        )}

        <div className="absolute top-3.5 right-3.5 badge badge-success">
          <IndianRupee size={14} />
          {room.rent_price.toLocaleString()}
        </div>
      </div>

      <div className="card-body">
        <h3 className="card-title">{room.title}</h3>

        <div className="card-meta">
          <MapPin size={16} />
          <span>{room.location}</span>
        </div>

        <div className="flex gap-2 mt-2">
          <span className="badge badge-primary">{room.property_type}</span>
          <span className="badge badge-warning flex items-center gap-1">
            <Users size={12} />
            {room.tenant_preference}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
          <Phone size={16} />
          <span>{room.contact_number}</span>
        </div>
      </div>
    </div>
  );
}
