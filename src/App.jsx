import React from 'react'
import { BrowserRouter , Routes , Route , Outlet } from 'react-router-dom'
import Home from "./Pages/Home.jsx"
import About from "./Pages/About.jsx"
import Contact from "./Pages/Contact.jsx"
import NotFound from "./Pages/NotFound.jsx"
import Navbar from "./componenets/Navbar.jsx"

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet/>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App