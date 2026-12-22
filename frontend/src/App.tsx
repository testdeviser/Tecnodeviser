import { Suspense } from "react";
import { Routes } from "react-router-dom";
import Seo from "./seo/Seo";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import { CartProvider } from "./context/CartContext";
import { PricingCurrencyProvider } from "./context/PricingCurrencyContext";
import { routes } from "./routes";

function App() {
  return (
    <PricingCurrencyProvider><CartProvider>
      <Seo />
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>{routes}</Routes>
      </Suspense>
    </CartProvider></PricingCurrencyProvider>
  );
}

export default App;

