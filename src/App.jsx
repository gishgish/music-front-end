import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CreativesPage from "./pages/CreativesPage";
import ServicesSection from "./components/ServiceSection";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import BookingScreen from "./pages/BookingScreen";
import BookSession from "./pages/BookSession";
import SessionPage from "./pages/SessionPage";


export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/creatives' element={<CreativesPage/>}></Route>
        <Route path='/services' element={<ServicesSection/>}></Route>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/booking' element={<BookingScreen/>}></Route>
        
        <Route path='/book-session' element={<BookSession/>}></Route>
        <Route path='/session-page' element={<SessionPage/>}></Route>
        
      </Routes>
      <Footer />
    </Router>
  );
}
