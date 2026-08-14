import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import AiSolutions from "../components/AiSolutions/AiSolutions.tsx";
import ReviewSlider from "../components/ReviewSlider/ReviewSlider.tsx";
import ContactForm from "../components/ContactForm/ContactForm.tsx";
import LatestNews from "../components/LatestNews/LatestNews.tsx";

const Services = () => {
  return (
    <div>
      <Header />

      {/************ AI Solutions For Every Industry ************/}
      <AiSolutions />
      {/************ AI Solutions End ************/}

      {/************ Businesses We've Helped Grow (Reviews) ************/}
      <ReviewSlider />
      {/************ Reviews End ************/}

      {/************ Ready To Build — Contact Form ************/}
      <ContactForm />
      {/************ Contact Form End ************/}

      {/************ Latest News ************/}
      <LatestNews />
      {/************ Latest News End ************/}

      <Footer />
    </div>
  );
};

export default Services;
