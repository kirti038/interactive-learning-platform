import { useEffect, useState } from "react";
import { fetchContents, createContent } from "../services/api";

export default function Dashboard() {
  const [contents, setContents] = useState([]);
  const [user, setUser] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const token = localStorage.getItem("token");

  // Decode JWT to get user info
  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ id: payload.id, role: payload.role });
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, [token]);

  // Fetch all contents
  useEffect(() => {
    fetchContents()
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.contents || [];
        setContents(data);
      })
      .catch(err => console.error(err));
  }, []);

  // Handle content creation (Mentors only)
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title) return alert("Title is required");

    try {
      const res = await createContent({ title, body }, token);
      setContents([res.data, ...contents]);
      setTitle("");
      setBody("");
      alert("Content created successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error creating content");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      {user && <p className="mb-4 text-gray-700">Logged in as: <span className="font-semibold">{user.role}</span></p>}

      {/* Mentor content creation form */}
      {user?.role === "mentor" && (
        <form onSubmit={handleCreate} className="mb-8 bg-gray-50 p-6 rounded shadow-md">
          <h3 className="text-xl font-semibold mb-3">Create New Content</h3>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full mb-3 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Body"
            value={body}
            onChange={e => setBody(e.target.value)}
            className="w-full mb-3 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 h-32"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600"
          >
            Create
          </button>
        </form>
      )}

      {/* List all contents */}
      <h3 className="text-xl font-semibold mb-3">All Contents</h3>
      {contents.length === 0 && <p className="text-gray-500">No contents available</p>}

      <div className="space-y-4">
        {contents.map(c => (
          <div key={c._id} className="p-4 border border-gray-300 rounded shadow-sm bg-white">
            <h4 className="text-lg font-semibold mb-2">{c.title}</h4>
            <p className="text-gray-700 mb-2">
              {c.body ? (c.body.length > 200 ? c.body.substring(0, 200) + "..." : c.body) : "No content"}
            </p>
            <small className="text-gray-500">By {c.author?.name || "Unknown"}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
