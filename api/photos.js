import process from "node:process";

export default async function handler(req, res) {
  const params = new URLSearchParams({
    engine: "google_maps_photos",
    data_id: process.env.GOOGLE_MAPS_DATA_ID,
    category_id: "CgIgARICEAE",
    hl: "en",
    api_key: process.env.SERPAPI_API_KEY,
  });

  try {
    const response = await fetch(
      `https://serpapi.com/search.json?${params}`
    );

    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error("SerpApi request failed");
    }

    res.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate=600"
    );
    return res.status(200).json(data.photos || []);
  } catch {
    return res.status(500).json({
      error: "Failed to fetch photos",
    });
  }
}