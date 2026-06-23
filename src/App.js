import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Meals from "./pages/Meals";
import MealDetails from "./pages/MealDetails";
import About from "./pages/About";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/meals"
          element={<Meals />}
        />

        <Route
          path="/meal/:id"
          element={<MealDetails />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;