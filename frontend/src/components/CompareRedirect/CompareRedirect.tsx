import { Navigate, useParams } from "react-router-dom";
import { CONFIGURATOR_COMPARE_PATH, CONFIGURATOR_SLUG, getComparePath } from "../../api/projects.ts";

/** Old links, /products/<slug>/compare, open the shared compare page with that product chosen. */
const CompareRedirect = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  return <Navigate to={slug === CONFIGURATOR_SLUG ? CONFIGURATOR_COMPARE_PATH : getComparePath(slug)} replace />;
};

export default CompareRedirect;
