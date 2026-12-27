import Header from "./components/header/Header";
import Home from "./components/Home/Home";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <style>{`
        #root {
          min-height: 100vh;
        }

        .app-shell {
          min-height: 100vh;
        }
      `}</style>

      <div className="app-shell">
        <Header />
        <Home />
        <Footer />
      </div>
    </>
  );
}

export default App;
