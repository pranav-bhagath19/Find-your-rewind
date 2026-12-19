import { Nav } from '../components/sections/Nav';
import { Hero } from '../components/sections/Hero';
import { CustomerProof } from '../components/sections/CustomerProof';
import { Finder } from '../components/sections/Finder';
import { HowItWorks } from '../components/sections/HowItWorks';
import { CategoriesSection } from '../components/sections/CategoriesSection';
import { OverviewTable } from '../components/sections/OverviewTable';
import { CTA } from '../components/sections/CTA';
import { Footer } from '../components/sections/Footer';
import { ProgressBar } from '../components/ProgressBar';

export function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg">
      <Nav />
      <main className="flex-1">
        <Hero />
        <CustomerProof />
        <Finder />
        <HowItWorks />
        <CategoriesSection />
        <OverviewTable />
        <CTA />
      </main>
      <Footer />
      <ProgressBar />
    </div>
  );
}
