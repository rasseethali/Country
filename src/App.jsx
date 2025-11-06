import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CountryList from "./Pages/CountryList";
import CountryDetails from "./Pages/CountryDetails";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CountryList />} />
        <Route path="/country/:name" element={<CountryDetails />} /> {/* ✅ */}
      </Routes>
    </Router>
  );
}

export default App;
