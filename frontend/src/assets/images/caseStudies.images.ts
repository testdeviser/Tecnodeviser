// ─────────────────────────────────────────────────────────────
// Images used exclusively on the Case Studies page
// ─────────────────────────────────────────────────────────────

// Hero banner
export { default as caseBanner } from "./case_stu-bnr.png";

// Case study project screenshots
import projectImg1 from "./CarCoverWorld.png";
import projectImg2 from "./Clarisound.png";
import projectImg3 from "./Verive.png";
import projectImg4 from "./JupiterConsutants.png";
import projectImg5 from "./AstroManch.png";
import projectImg6 from "./fly.png";
import projectImg7 from "./epic.png";
import projectImg8 from "./Live.png";
import projectImg9 from "./Bladnoch.png";
import projectImg10 from "./SPARK.png";
import projectImg11 from "./thekids.png";
import projectImg12 from "./ecommerce-websites.png";

// Clarisound detail-page section images
import clarisoundBanner from "./clarisound-banner.png";
import clarisoundMobile from "./clarisound-mobile.png";
import clarisoundAwards from "./clarisound-awards.png";
import clarisoundBusinessValue from "./why_choose-img2.jpg";
import clarisoundApproach from "./Clarisound.png";
import veriveBanner from "./verive-banner.png";
import veriveMobile from "./verive-mobile.png";
import veriveLocations from "./verive-locations.png";
import veriveApproach from "./Verive.png";
import veriveBusinessValue from "./lat_ew-1.png";
import astroManchBanner from "./astromanch-banner.png";
import astroManchMobile from "./astromanch-mobile.png";
import astroManchLaptop from "./astromanch-laptop.png";
import astrobusiness from "./why_choose-img1.jpg";
import flytpathBanner from "./flytpath-banner.png";
import flytpathMobile from "./flytpath-mobile.png";
import flytpathMission from "./flytpath-mission.png";
import businessfly from "./lat_ew-2.png";
import jupiterConsultantsBanner from "./jupiter-consultants-banner.png";
import jupiterConsultantsoverview from "./jupiter-1.png";
import jupiterLocations from "./jupiter-2.png";
import jupiterapproach from "./jupiter-2.png";
import jupiterbusiness from "./we_build-ryt-img.jpg";

// Car Cover World detail-page section images
import carCoverWorldBanner from "./car-cover-world-banner.png";
import carCoverWorldCar1 from "./car-cover-world-car-1.png";
import carCoverWorldCar2 from "./car-cover-world-car-2.png";
import carCoverWorldAppShowcase from "./CarCoverWorld.png";
import carCoverWorldWebsiteMockup from "./just-img.png";

export {
  projectImg1,
  projectImg2,
  projectImg3,
  projectImg4,
  projectImg5,
  projectImg6,
  projectImg7,
  projectImg8,
  projectImg9,
  projectImg10,
  projectImg11,
  projectImg12,
};

// Replace each project's image paths here; the listing and detail pages use this map.
export const caseStudyImages = {
  "Car-Cover-World": {
    image: projectImg1,
    heroImage: carCoverWorldBanner,
    overviewImage: carCoverWorldCar1,
    challengeImage: carCoverWorldCar2,
    approachImage: carCoverWorldAppShowcase,
    businessValueImage: carCoverWorldWebsiteMockup,
    fullImage: projectImg1,
  },
  Clarisound: {
    image: projectImg2,
    heroImage: clarisoundBanner,
    overviewImage: clarisoundMobile,
    challengeImage: clarisoundAwards,
    approachImage: clarisoundApproach,
    businessValueImage: clarisoundBusinessValue,
    fullImage: projectImg2,
  },
  Verive: {
    image: projectImg3,
    heroImage: veriveBanner,
    overviewImage: veriveMobile,
    challengeImage: veriveLocations,
    approachImage: veriveApproach,
    businessValueImage: veriveBusinessValue,
    fullImage: projectImg3,
  },
  "Jupite-Consultants": {
    image: projectImg4,
    heroImage: jupiterConsultantsBanner,
    overviewImage: jupiterConsultantsoverview,
    challengeImage: jupiterLocations,
    approachImage: jupiterapproach,
    businessValueImage: jupiterbusiness,
    fullImage: projectImg4,
  },
  AstroManch: {
    image: projectImg5,
    heroImage: astroManchBanner,
    overviewImage: astroManchMobile,
    challengeImage: astroManchLaptop,
    approachImage: projectImg5,
    businessValueImage:astrobusiness,
    fullImage: projectImg5,
  },
  "Flytpath-Aviation": {
    image: projectImg6,
    heroImage: flytpathBanner,
    overviewImage: flytpathMobile,
    challengeImage: flytpathMission,
    approachImage: projectImg6,
    businessValueImage: businessfly,
    fullImage: projectImg6,
  },
  "Epic-Outdoor-Kitchens": {
    image: projectImg7,
    heroImage: projectImg7,
    overviewImage: projectImg7,
    challengeImage: projectImg7,
    approachImage: projectImg7,
    businessValueImage: projectImg7,
    fullImage: projectImg7,
  },
  "Live-Ultimate": {
    image: projectImg8,
    heroImage: projectImg8,
    overviewImage: projectImg8,
    challengeImage: projectImg8,
    approachImage: projectImg8,
    businessValueImage: projectImg8,
    fullImage: projectImg8,
  },
  "Bladnoch-Distillery": {
    image: projectImg9,
    heroImage: projectImg9,
    overviewImage: projectImg9,
    challengeImage: projectImg9,
    approachImage: projectImg9,
    businessValueImage: projectImg9,
    fullImage: projectImg9,
  },
  SPARK: {
    image: projectImg10,
    heroImage: projectImg10,
    overviewImage: projectImg10,
    challengeImage: projectImg10,
    approachImage: projectImg10,
    businessValueImage: projectImg10,
    fullImage: projectImg10,
  },
  "The-Kids": {
    image: projectImg11,
    heroImage: projectImg11,
    overviewImage: projectImg11,
    challengeImage: projectImg11,
    approachImage: projectImg11,
    businessValueImage: projectImg11,
    fullImage: projectImg11,
  },
} as const;

// Tool / technology icons
export { default as figmaIcon }      from "./log_fig-1.svg";
export { default as wordpressIcon }  from "./log_fig-2.svg";
export { default as webflowIcon }    from "./log_fig-3.svg";
export { default as reactIcon }      from "./log_fig-4.svg";
export { default as photoshopIcon }  from "./log_fig-5.svg";
export { default as shopifyIcon }    from "./log_fig-6.svg";

// UI icons
export { default as tickIcon } from "./tick_li-img.svg";
