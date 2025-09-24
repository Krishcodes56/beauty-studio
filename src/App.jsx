import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import ServiceDetail from "./pages/ServiceDetail";
import Checkout from "./pages/Checkout"; // new
import ThankYou from "./pages/ThankYou"; // new

function AppWrapper() {
  const location = useLocation();
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  // Hide Header on service detail and checkout pages
  const hideHeader = location.pathname.startsWith("/service/") || location.pathname.startsWith("/checkout");

  return (
    <>
      <Preloader />
      {!hideHeader && <Header user={user} setUser={setUser} />}
      <Routes>
        <Route path="/" element={<Home user={user} setUser={setUser} />} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
        <Route path="/service/:serviceName" element={<ServiceDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
