import SendEmailForm from "../../SendEmailForm ";
import AboutMe from "../AboutMe";
import ContactMe from "../ContactMe";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import MyExperience from "../MyExperience";
import MyPortfolio from "../MyPortfolio";
import MySkills from "../MySkills";
import MyCertifications from "../MyCertifications";
import Testimonial from "../Testimonials";
import Snowfall from "react-snowfall";

export default function Home() {

  return (
    <>
      <Snowfall
        snowflakeCount={120}
        speed={[0.5, 2]}
        radius={[0.5, 3]}
        style={{ position: 'fixed', width: '100vw', height: '100vh', zIndex: 9999, pointerEvents: 'none' }}
      />
      <HeroSection />

      <AboutMe />
      <MyExperience />
      <MySkills />
      <MyPortfolio />
      <MyCertifications />
      {/* <Testimonial />  */}
      {/* <ContactMe /> */}
      {/* <SendEmailForm /> */}
      <Footer />
      
    </>
  );
}
