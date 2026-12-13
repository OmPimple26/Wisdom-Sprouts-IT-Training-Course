import { useNews } from "../context/NewsContext";
import NewsCard from "./NewsCard";

const NewsList = () => {
  const { news, loading, error, category, searchQuery } = useNews();

  if (loading) {
    return (
      <div className="status-message">
        <div className="loader"></div>
        <p>Fetching the latest news...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-message error-message">
        <h3>Unable to load news</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!news || news.length === 0) {
    return (
      <div className="status-message">
        <h3>No articles found</h3>
        <p>Try another keyword or select a different category.</p>
      </div>
    );
  }

  return (
    <section className="news-section">
      <div className="section-heading">
        <div>
          <span className="section-label">THE LATEST</span>
          <h2>
            {searchQuery
              ? `Search results for "${searchQuery}"`
              : `${category} News`}
          </h2>
        </div>

        <span className="article-count">
          {news.length} articles
        </span>
      </div>

      <div className="news-grid">
        {news.map((article, index) => (
          <NewsCard
            key={article.url || index}
            article={article}
          />
        ))}
      </div>
    </section>
  );
};

export default NewsList;
