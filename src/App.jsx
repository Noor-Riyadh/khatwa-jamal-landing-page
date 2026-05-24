import BranchesSection from "./Components/BranchesSection";
import Footer from "./Components/Footer";
import GallerySection from "./Components/GallerySection";
import HeroSection from "./Components/HeroSection";
import MainHeader from "./Components/MainHeader";
import MeunSection from "./Components/MeunSection";

export default function App() {
  return (
    <div className="w-full h-dvh overflow-auto bg-white">
      <MainHeader />
      <HeroSection />
      <MeunSection />
      <GallerySection />
      <BranchesSection />
      <Footer />
    </div>
  );
}
