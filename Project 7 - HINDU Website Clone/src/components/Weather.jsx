import { useNews } from "../context/NewsContext";

const Weather = () => {
  const { weather, weatherLoading } = useNews();

  if (weatherLoading) {
    return <span className="weather">Loading weather...</span>;
  }

  if (!weather) {
    return <span className="weather">Weather unavailable</span>;
  }

  return (
    <div className="weather">
      <img
        src={`https:${weather.current.condition.icon}`}
        alt={weather.current.condition.text}
      />

      <span>
        {weather.location.name},{" "}
        {Math.round(weather.current.temp_c)}°C
      </span>
    </div>
  );
};

export default Weather;
