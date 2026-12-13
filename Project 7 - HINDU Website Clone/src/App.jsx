
import { NewsProvider } from "./context/NewsContext";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <NewsProvider>
      <Home />
    </NewsProvider>
  );
}

export default App;
