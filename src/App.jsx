import axios from "axios";
import { useState } from "react";

export default function App() {

  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/short", {
        originalUrl,
      });

      // FIX HERE
      setShortUrl(res.data.url);

      console.log("API response:", res.data);

    } catch (err) {
      console.log("API Error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          URL Shortener
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">

          <input
            type="text"
            placeholder="Enter URL to shorten"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            required
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-md py-2 font-semibold hover:bg-blue-700 transition"
          >
            Shorten
          </button>
        </form>

        {/* SHORT URL SECTION */}
        {shortUrl && (
          <div className="mt-6 text-center">
            <p className="text-lg font-medium">Shortened URL:</p>

            <a
              href={shortUrl.fullShortUrl}
              target="_blank"
              className="text-blue-600 font-semibold underline"
            >
              {shortUrl.fullShortUrl}
            </a>

            {/* QR Code */}
            <div className="mt-4">
              <img
                src={shortUrl.qrCodeImg}
                alt="Generated QR Code"
                className="mx-auto w-40 h-40"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
