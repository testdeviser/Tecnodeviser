import { Link, useParams } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { courses } from "../data/schoolCourses.data";
import CompleteSEO from "./CompleteSEO";

const SingleCourse = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    return (
      <>
        <Header />
        <main className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-5 py-20 text-center">
          <h1 className="text-4xl font-bold">Course Not Found</h1>
          <p>The course you are looking for is unavailable.</p>
          <Link to="/techno-school" className="rounded-full bg-[#217EB9] px-8 py-3 text-white">
            Back to Techno School
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return <CompleteSEO key={course.slug} course={course.slug === "complete-seo" ? undefined : course} />;
};

export default SingleCourse;
