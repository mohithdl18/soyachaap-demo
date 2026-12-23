import OrderCursor from "./OrderCursor";
import About from "./components/About";
import { ORDERING_API_URL } from "./config";
import FloatingBar from "./components/FloatingBar";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import MustTry from "./components/MustTry";
import HeroStage from "./components/HeroStage";
import RestaurantSchema from "./components/RestaurantSchema";
import Reviews from "./components/Reviews";

// Dish photos and links come from the ordering backend; refresh the page every 10 minutes.
export const revalidate = 600;

export default function Home() {
  return (
    <>
      <RestaurantSchema />
      <OrderCursor />
      <FloatingBar />
      {/* The blue ChaliMeter card is switched off: tonight's temperature now shows as a small tag on the Santa
          mascot (ChaliMascot.tsx). To bring the card back: import ChaliMeter from "./components/ChaliMeter" and
          render <ChaliMeter api={ORDERING_API_URL} /> here. */}
      <main className="relative bg-char">
        {/* 1. Hero stays pinned... */}
        <HeroStage>
          <Hero api={ORDERING_API_URL} />
        </HeroStage>

        {/* 2. ...and everything below slides up over it */}
        <div className="relative z-10">
          <About />
          <MustTry />
          <Gallery />
          <Reviews />
          <Footer />
        </div>
      </main>
    </>
  );
}
