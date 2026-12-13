import { createContext, useContext, useEffect, useState } from "react";

import axios from "axios";

const NewsContext = createContext();

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const categoryQueries = {
  India: "India",
  World: "world OR international",
  Sports: "sports OR cricket OR football",
  Entertainment: "entertainment OR cinema OR movies",
};

export const NewsProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("India");
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Fetch news according to selected category
  const fetchNews = async (selectedCategory = category) => {
    if (!NEWS_API_KEY) {
      setError("Please add your News API key in the .env file.");
      setNews([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const query = categoryQueries[selectedCategory] || selectedCategory;

      const response = await axios.get("https://newsapi.org/v2/everything", {
        params: {
          q: query,
          language: "en",
          sortBy: "publishedAt",
          pageSize: 20,
          apiKey: NEWS_API_KEY,
        },
      });

      if (response.data.status === "ok") {
        const validArticles = response.data.articles.filter(
          (article) =>
            article.title &&
            article.title !== "[Removed]" &&
            article.url &&
            article.url !== "https://removed.com" &&
            article.description,
        );

        setNews(validArticles);
      } else {
        setNews([]);
        setError("Unable to fetch news. Please try again.");
      }
    } catch (err) {
      console.error("News API Error:", err);

      setNews([]);
      setError(
        err.response?.data?.message ||
          "Something went wrong while fetching news.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch news when category changes
  useEffect(() => {
    fetchNews(category);
  }, [category]);

  // Search news by keyword
  const searchNews = async (query) => {
    if (!query.trim()) {
      setSearchQuery("");
      fetchNews(category);
      return;
    }

    if (!NEWS_API_KEY) {
      setError("Please add your News API key in the .env file.");
      return;
    }

    setSearchQuery(query);
    setLoading(true);
    setError("");

    try {
      const response = await axios.get("https://newsapi.org/v2/everything", {
        params: {
          q: query,
          language: "en",
          sortBy: "publishedAt",
          pageSize: 20,
          apiKey: NEWS_API_KEY,
        },
      });

      const articles = response.data.articles || [];

      setNews(
        articles.filter(
          (article) =>
            article.title &&
            article.title !== "[Removed]" &&
            article.url &&
            article.description,
        ),
      );
    } catch (err) {
      console.error("Search Error:", err);
      setNews([]);
      setError(err.response?.data?.message || "Unable to search news.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch current weather
  const fetchWeather = async () => {
    if (!WEATHER_API_KEY) return;

    setWeatherLoading(true);

    try {
      const response = await axios.get(
        "https://api.weatherapi.com/v1/current.json",
        {
          params: {
            key: WEATHER_API_KEY,
            q: "auto:ip",
          },
        },
      );

      setWeather(response.data);
    } catch (err) {
      console.error("Weather API Error:", err);
      setWeather(null);
    } finally {
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const changeCategory = (newCategory) => {
    setCategory(newCategory);
    setSearchQuery("");
  };

  return (
    <NewsContext.Provider
      value={{
        news,
        category,
        searchQuery,
        loading,
        error,
        weather,
        weatherLoading,
        setCategory: changeCategory,
        searchNews,
        fetchNews,
        fetchWeather,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

// Custom hook to consume NewsContext
export const useNews = () => {
  const context = useContext(NewsContext);

  if (!context) {
    throw new Error("useNews must be used inside NewsProvider");
  }

  return context;
};
