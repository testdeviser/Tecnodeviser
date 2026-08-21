import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import CaseStudies from "./pages/CaseStudies";
import SingleCaseStudy from "./pages/SingleCaseStudy";
import Services from "./pages/Services";
import SingleService from "./pages/SingleService";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:id" element={<SingleCaseStudy />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<SingleService />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
