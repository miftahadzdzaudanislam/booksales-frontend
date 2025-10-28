import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserProfile } from "../../../_services/users";
import { logout } from "../../../_services/auth";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const token = localStorage.getItem('accessToken');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setLoading(false);
        return;
      }

      setLoading(true);
      const data = await getUserProfile();
      setProfile(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
      if (token) {
        await logout({ token });
        localStorage.removeItem('userInfo');
      }
  
      navigate('/')
    }

  return (
    <section className="p-4 sm:p-6 bg-gray-50 dark:bg-gray-900 min-h-[60vh]">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
        <h1 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">My Profile</h1>

        {loading && <p className="text-sm text-gray-500">Loading...</p>}

        {!loading && profile && (
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-28 h-28 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-2xl text-gray-400">
              {profile.name ? profile.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="flex-1">
              <p className="text-lg font-medium text-gray-900 dark:text-white">{profile.name ?? "-"}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{profile.email ?? "-"}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Role: {profile.role ?? "-"}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Joined: {profile.created_at ? new Date(profile.created_at.replace(" ", "T")).toLocaleDateString() : "-"}</p>

              <div className="mt-4 space-x-2">
                <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm">Logout</button>
              </div>
            </div>
          </div>
        )}

        {!loading && !profile && (
          <p className="text-sm text-gray-500">Profile not available.</p>
        )}
      </div>
    </section>
  );
}