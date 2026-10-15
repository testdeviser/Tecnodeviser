import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import robotImage from "../assets/images/robot_img-lt.png";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden bg-gradient-to-b from-[#EAF4FB] to-white px-5 py-16 text-center max-sm:px-[15px] max-sm:py-10">
        <div className="relative mx-auto flex max-w-[760px] flex-col items-center">
          <p className="font-instrument text-[100px] font-bold leading-none tracking-tight text-[#217EB9] max-sm:text-[76px]">404</p>
          <img src={robotImage} alt="Techno Deviser robot illustration" className="my-6 h-[300px] w-full max-w-[320px] object-contain max-sm:h-[220px]" />
          <h1 className="font-instrument text-[44px] font-bold leading-tight text-[#111] max-sm:text-[30px]">Page Not Found</h1>
          <p className="mt-4 max-w-[480px] font-dm text-[18px] leading-relaxed text-[#555] max-sm:text-[16px]">
            We couldn’t find the page you’re looking for. Let’s get you back on track.
          </p>
          <Link to="/" className="mt-7 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 font-dm text-[18px] font-medium text-white transition-all duration-300 hover:bg-gradient-to-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#217EB9] max-sm:text-[16px]">
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
