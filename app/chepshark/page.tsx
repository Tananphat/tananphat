"use client";
import axios from "axios";
import { useEffect, useState } from "react";

function CheapShark() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCheapShark = async () => {
      try {
        const response = await axios.get(
          "https://www.cheapshark.com/api/1.0/deals"
        );

        setDeals(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCheapShark();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-4xl">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-4xl text-red-500">Error: {error}</h1>
      </div>
    );
  }

  return (
    <div className="bg-red-600">
      <h1 className="text-4xl text-center my-5"> เกมลดราคาจาก CheapShark</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-5">
        {deals.map((item) => (
          <a
            key={item.dealID}
            href={`https://www.cheapshark.com/redirect?dealID=${item.dealID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-400 w-full rounded-xl p-3 hover:shadow-lg hover:scale-105 transition block"
          >
            <h2 className="text-center text-lg font-bold mb-2 line-clamp-2">
              {item.title}
            </h2>

            <img
              src={item.thumb}
              alt={item.title}
              className="w-full h-40 object-cover rounded"
            />

            <p className="text-center mt-2 font-semibold">
               ราคา {item.salePrice}$
              <span className="line-through text-sm text-gray-700 ml-2">
                {item.normalPrice}$
              </span>
            </p>

            <p className="text-center text-sm text-red-700">
              ลด {Math.round(item.savings)}%
            </p>

            <p className="text-center text-blue-800 mt-3 text-sm">
              ซื้อเกม →
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default CheapShark;
