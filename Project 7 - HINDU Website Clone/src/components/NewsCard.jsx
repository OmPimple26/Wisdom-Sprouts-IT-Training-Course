const NewsCard = ({ article }) => {
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const image =
    article.urlToImage ||
    "https://placehold.co/600x400/e9e9e9/555?text=The+Hindu";

  return (
    <article className="news-card">
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="news-image-link"
      >
        <img
          src={image}
          alt={article.title}
          className="news-image"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/600x400/e9e9e9/555?text=News";
          }}
        />
      </a>

      <div className="news-card-content">
        <span className="news-source">
          {article.source?.name || "News"}
        </span>

        <h2>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {article.title}
          </a>
        </h2>

        <p className="news-description">
          {article.description || "Read the full story for details."}
        </p>

        <div className="news-meta">
          <span>{formatDate(article.publishedAt)}</span>

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read More →
          </a>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
