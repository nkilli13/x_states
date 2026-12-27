
import LocationSelector from "./components/LocationSelector";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1>Location Selector</h1>
      <p className="subtitle">
        Select your country, state, and city
      </p>

      <LocationSelector />
    </main>
  );
}

export default App;
