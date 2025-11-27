import InfoSection from "../components/InfoSection";
import CardFeatured from "../components/CardFeatured";
import CardsGrid from "../components/CardsGrid";
import CardExtraStyles from "../components/CardExtraStyles";

function Home() {
  return (
    <>
      <InfoSection />
      <CardFeatured />
      <CardsGrid />
      <CardExtraStyles />   {/* ← NUEVO */}
    </>
  );
}

export default Home;
