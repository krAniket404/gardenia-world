import process from "node:process";

export default async function handler(req, res) {
  const apiKey = process.env.SERPAPI_API_KEY;
  const dataId = process.env.GOOGLE_MAPS_DATA_ID;
  const missingConfig = [
    !apiKey && "SERPAPI_API_KEY",
    !dataId && "GOOGLE_MAPS_DATA_ID",
  ].filter(Boolean);

  if (missingConfig.length) {
    console.error(`[api/photos] Missing environment variables: ${missingConfig.join(", ")}`);
    return res.status(500).json({ error: "Photo service is not configured" });
  }

  const params = new URLSearchParams({
    engine: "google_maps_photos",
    data_id: dataId,
    category_id: "CgIgARICEAE",
    hl: "en",
    api_key: apiKey,
  });

  try {
    const response = await fetch(
      `https://serpapi.com/search.json?${params}`
    );

    const data = await response.json();

    if (!response.ok || data.error) {
      console.error("[api/photos] SerpApi request failed", {
        status: response.status,
        error: data.error,
      });
      return res.status(502).json({ error: "Photo provider request failed" });
    }

    res.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate=600"
    );
    return res.status(200).json(data.photos || []);
  } catch (error) {
    console.error("[api/photos] Request failed", error?.name || "Unknown error");
    return res.status(500).json({
      error: "Failed to fetch photos",
    });
  }
}