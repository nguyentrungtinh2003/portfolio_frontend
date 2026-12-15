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

export default function Home() {
  return (
    <>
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
