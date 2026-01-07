import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/Navbar";
import { Trash2, Edit } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MyRooms() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchMyRooms();
  }, [user]);

  const fetchMyRooms = async () => {
    const { data } = await supabase
      .from("rooms")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setRooms(data || []);
    setLoading(false);
  };

  const handleDelete = async (roomId, images) => {
    if (!confirm("Are you sure you want to delete this room?")) return;

    if (images?.length) {
      for (const imageUrl of images) {
        const path = imageUrl.split("/").slice(-2).join("/");
        await supabase.storage.from("room-images").remove([path]);
      }
    }

    await supabase.from("rooms").delete().eq("id", roomId);
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="page-content">
          <div className="container text-center">
            <h2 className="page-title mb-4">Please login to view your rooms</h2>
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
          <div className="flex justify-between items-center mb-6">
            <h1 className="page-title">My Rooms</h1>
            <button
              onClick={() => navigate("/add-room")}
              className="btn btn-primary"
            >
              Add New Room
            </button>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
            </div>
          ) : rooms.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">
                You haven’t added any rooms yet
              </div>
              <div className="empty-state-text">
                Click “Add New Room” to get started
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 grid-cols-sm-2 grid-cols-lg-3">
              {rooms.map((room) => (
                <div key={room.id} className="card">
                  <img
                    src={room.images?.[0]}
                    alt={room.title}
                    className="card-image"
                  />

                  <div className="card-body">
                    <h3 className="card-title">{room.title}</h3>

                    <div className="card-meta">📍 {room.location}</div>

                    <div className="card-price">
                      ₹{room.rent_price.toLocaleString()}
                    </div>

                    <div className="flex gap-2 mb-3">
                      <span className="badge badge-primary">
                        {room.property_type}
                      </span>
                      <span className="badge badge-warning">
                        {room.tenant_preference}
                      </span>
                    </div>

                    <div className="card-actions">
                      <button
                        onClick={() => navigate(`/edit-room/${room.id}`)}
                        className="btn btn-outline btn-sm"
                      >
                        <Edit size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(room.id, room.images)}
                        className="btn btn-danger btn-sm"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
