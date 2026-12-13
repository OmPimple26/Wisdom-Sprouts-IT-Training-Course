import { useNews } from "../context/NewsContext";

const Navbar = () => {
  const { category, setCategory } = useNews();

  const categories = [
    "India",
    "World",
    "Sports",
    "Entertainment",
  ];

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="nav-links">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item ? "nav-link active" : "nav-link"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
