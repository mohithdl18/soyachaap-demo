import OrderCursor from "./OrderCursor";
import About from "./components/About";
import { ORDERING_API_URL } from "./config";
import ChaliMeter from "./components/ChaliMeter";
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
      <ChaliMeter api={ORDERING_API_URL} />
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
