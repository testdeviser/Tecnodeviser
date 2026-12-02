import { Navigate, useLocation } from "react-router-dom";

// Preserve old cart and checkout links, including selected product and plan parameters.
export default function CheckoutRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/checkout${search}`} replace />;
}
