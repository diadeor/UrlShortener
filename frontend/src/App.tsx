import NavBar from "./components/NavBar";
import Home from "./pages/Home";

function App() {
  return (
    <div className="text-(--text-color) w-full h-full">
      <NavBar />
      <div className="inside bg-slate-800/50 backdrop-blur-xs flex flex-col items-center min-h-svh">
        <Home />
      </div>
    </div>
  );
}

export default App;
