import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./components/home/Home";
import Reservation from "./components/reservation/Reservation";
import Features from "./components/features/Features";
import About from "./components/about/About";
import Menu from "./components/menu/Menu";
import Gallery from "./components/gallery/Gallery";
import Testimonials from "./components/testimonials/Testimonials";
import Footer from "./components/footer/Footer";
import Login from "./components/login/Login";
import Register from "./components/register/Register";
import { useState } from "react";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 🟢 حالة تسجيل الدخول

  return (
    <Router>
      {/* الهيدر دايمًا موجود */}
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      {/* الراوتس */}
      <Routes>
        {/* الصفحة الرئيسية */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <>
                <Home />
                <Reservation />
                <Features />
                <About />
                <Menu />
                <Gallery />
                <Testimonials />
                <Footer />
              </>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* تسجيل الدخول */}
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Login setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />

        {/* التسجيل */}
        <Route
          path="/register"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Register setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default App;