export default async function handler(req, res) {
  const PLACE_ID = "ChIJs7jaaAD_zpQRU7MSvRaP43Q";
  const key = process.env.GOOGLE_API_KEY;

  if (!key) {
    return res.status(500).json({
      status: "ERROR",
      message: "GOOGLE_API_KEY não configurada no ambiente do Vercel.",
    });
  }

  const url =
    `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}` +
    `&fields=name,rating,user_ratings_total,reviews&reviews_sort=newest&key=${key}`;

  try {
    const r = await fetch(url);
    const data = await r.json();

    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({
      status: "ERROR",
      message: "Falha ao buscar avaliações do Google.",
      error: String(e),
    });
  }
}
