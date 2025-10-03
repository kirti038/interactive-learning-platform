import { useEffect, useState } from "react";
import { fetchContents } from "../services/api";
import ContentCard from "../components/ContentCard";

export default function Home() {
  const [contents, setContents] = useState([]);

  useEffect(() => {
    fetchContents()
      .then(res => {
        // Handle different backend responses
        if (Array.isArray(res.data)) {
          setContents(res.data);
        } else if (Array.isArray(res.data.contents)) {
          setContents(res.data.contents);
        } else {
          setContents([]); // fallback
        }
      })
      .catch(err => {
        console.error("Error fetching contents:", err);
        setContents([]); // fallback on error
      });
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Latest Contents</h2>

      {contents.length === 0 ? (
        <p className="text-gray-500">No contents available</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {contents.map(c => (
            <ContentCard key={c._id} content={c} />
          ))}
        </div>
      )}
    </div>
  );
}
