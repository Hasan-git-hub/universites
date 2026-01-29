export default async function handler(req, res) {
  const { name, country } = req.query;

  const url = `http://universities.hipolabs.com/search?name=${name}&country=${country || ""}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "API error" });
  }
}
