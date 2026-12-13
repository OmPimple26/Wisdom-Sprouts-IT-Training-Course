import Header from "../components/Header";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import NewsList from "../components/NewsList";

const Home = () => {
  return (
    <>
      <Header />
      <Navbar />

      <main className="container home-content">
        <div className="welcome-section">
          <p className="welcome-label">YOUR NEWS, YOUR WORLD</p>

          <h1>
            Stay informed.
            <br />
            <span>Stay ahead.</span>
          </h1>

          <p>
            The stories that matter, from India and around the world.
          </p>
        </div>

        <SearchBar />

        <NewsList />
      </main>

      <footer className="footer">
        <div className="container">
          <h2>The Hindu</h2>
          <p>
            Independent journalism. Informed perspectives.
          </p>
          <p className="copyright">
            © {new Date().getFullYear()} News Portal. Built for learning.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Home;
