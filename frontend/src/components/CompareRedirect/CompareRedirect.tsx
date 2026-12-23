import { Navigate, useParams, useSearchParams } from "react-router-dom";
import { COMPARE_PATH, CONFIGURATOR_COMPARE_PATH, CONFIGURATOR_SLUG } from "../../api/projects.ts";

/** Old links, /products/compare?product=<slug> and /products/<slug>/compare, open the section that compares the packages. */
const CompareRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const product = slug ?? searchParams.get("product");
  return <Navigate to={product === CONFIGURATOR_SLUG ? CONFIGURATOR_COMPARE_PATH : COMPARE_PATH} replace />;
};

export default CompareRedirect;
