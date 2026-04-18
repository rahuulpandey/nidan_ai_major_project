import { Router } from "express";

const router = Router();

router.get("/api/news/health", async (req, res) => {
  try {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=health&language=en&pageSize=6&apiKey=${process.env.NEWS_API_KEY}`
    );
    const data = await response.json();
    
    if (data.status === "ok") {
      res.json(data.articles);
    } else {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  } catch (error) {
    res.status(500).json({ error: "News API error" });
  }
});

export default router;