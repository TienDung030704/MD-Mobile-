import {
  Header,
  Footer,
  LoadingScreen,
  FloatingActions,
} from "@/components/common";
import {
  HeroSlider,
  BrandMarquee,
  BentoSection,
  CategoryShowcaseSections,
  ArticlesSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bgDark text-textPrimary relative flex flex-col justify-between overflow-x-hidden">
      <LoadingScreen />
      <Header />
      <HeroSlider />
      <BrandMarquee />
      <BentoSection />
      <CategoryShowcaseSections />
      <ArticlesSection />
      <Footer />
      <FloatingActions />
    </main>
  );
}
