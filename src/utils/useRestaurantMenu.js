import { useEffect, useState } from "react";
import { FETCH_MENU } from "./constants";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!resId) return;

    const fetchData = async () => {
      try {
        const response = await fetch(`${FETCH_MENU}${resId}`);

        console.log("STATUS:", response.status);

        // Read raw response first (prevents crash)
        const text = await response.text();

        if (!text) {
          throw new Error("Empty response from API");
        }

        console.log("RAW RESPONSE:", text);

        // Parse safely
        const json = JSON.parse(text);

        setResInfo(json?.data || null);
      } catch (err) {
        console.error("Error fetching menu:", err);
        setError(err.message);
      }
    };

    fetchData();
  }, [resId]);

  return { resInfo, error };
};

export default useRestaurantMenu;