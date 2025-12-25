import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

/* Components */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* Pages */
import Home from "./pages/Home";
import Store from "./pages/Store";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Stores from "./sections/Stores";
import Bakery from "./sections/bakery";
import LifestyleSection from "./sections/lifeStyleSection";

function App() {
  return (
    <Router>
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes>

          {/* الصفحة الرئيسية فقط */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <Services />
                <About />
                <Bakery />
                <LifestyleSection />
                <Contact />
              </>
            }
          />

          {/* صفحة جميع المتاجر */}
          <Route path="/stores" element={<Stores />} />

          {/* صفحة متجر واحد */}
          <Route path="/store/:id" element={<Store />} />

        </Routes>
      </AnimatePresence>

      <Footer />
    </Router>
  );
}

export default App;
