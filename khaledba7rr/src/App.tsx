import About from "./Components/About/about";
import FaqSection from "./Components/FAQSection/FAQSection";
import Footer from "./Components/Footer/footer";
import Header from "./Components/Header/header";
import Hero from "./Components/Hero/hero";
import ServicesSection from "./Components/Services/services-section";
import Works from "./Components/Works/works";

import "./styles/global.scss";

function App() {
  return (
    <div id="wrapper">
      <Header />
      <Hero />
      <section id="content">
        <About />
        <Works />
        <ServicesSection />
        <FaqSection />
      </section>
      <Footer />
    </div>
  );
}

export default App;
