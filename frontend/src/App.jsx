import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [form, setForm] = useState({ date: "", mood: "happy", note: "" });
  const [entries, setEntries] = useState([]);
  const [moodFilter, setMoodFilter] = useState("all");

  const userId = "123";

  const fetchEntries = async () => {
    const res = await axios.get(`http://localhost:5000/api/journals/${userId}`);
    setEntries(res.data);
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.mood || !form.note.trim()) {
      alert("Please fill out all fields before submitting.");
      return;
    }

    await axios.post("http://localhost:5000/api/journals/add", {
      ...form,
      userId,
    });
    setForm({ date: "", mood: "happy", note: "" }); 
    fetchEntries();
  };

  return (
    <main className="max-w-xl mx-auto p-6 bg-white rounded-md shadow-sm">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Wellness Journal
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-gray-50 p-4 rounded-md border"
      >
        <input
          type="date"
          className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <select
          className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
          value={form.mood}
          onChange={(e) => setForm({ ...form, mood: e.target.value })}
        >
          <option value="happy">Happy</option>
          <option value="sad">Sad</option>
          <option value="neutral">Neutral</option>
        </select>
        <textarea
          className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
          placeholder="Write your thoughts..."
          rows={3}
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
        <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors">
          Add Entry
        </button>
      </form>

      <div className="mt-6 flex items-center gap-3">
        <h2 className="text-xl font-semibold text-gray-800">
          Previous Entries
        </h2>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-gray-700 ml-auto"
          value={moodFilter}
          onChange={(e) => setMoodFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="happy">Happy</option>
          <option value="sad">Sad</option>
          <option value="neutral">Neutral</option>
        </select>
      </div>

      <ul className="mt-4 space-y-3">
        {entries
          .filter((entry) => moodFilter === "all" || entry.mood === moodFilter)
          .map((entry, index) => (
            <li
              key={index}
              className="border border-gray-200 bg-gray-50 rounded p-3"
            >
              <div className="text-gray-900 font-medium">
                {entry.date?.slice(0, 10)}
              </div>
              <div className="text-sm text-gray-600">Mood: {entry.mood}</div>
              <div className="text-sm text-gray-700 mt-1">
                Note: {entry.note}
              </div>
            </li>
          ))}
      </ul>
    </main>
  );
}

export default App;
