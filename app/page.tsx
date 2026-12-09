import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { IntroClaim } from '@/components/IntroClaim';
import { Configurator } from '@/components/Configurator';
import { RegionShowcase } from '@/components/RegionShowcase';
import { ProjectGallery } from '@/components/ProjectGallery';
import { RegionFooter } from '@/components/RegionFooter';
import { Faq } from '@/components/Faq';
import { ContactCapture } from '@/components/ContactCapture';
import { ReviewsBand } from '@/components/ReviewsBand';
import { BrandThemeProvider } from '@/components/BrandTheme';
import { StructuredData } from '@/components/StructuredData';
import { AdvibaFloater } from '@/components/AdvibaFloater';

export default function Page() {
  return (
    <BrandThemeProvider className="min-h-screen bg-canvas">
      <StructuredData />
      <Header />
      <Hero />
      <IntroClaim />
      <Configurator />
      <ProjectGallery />
      <ReviewsBand />
      <RegionShowcase />
      <Faq />
      <ContactCapture />
      <RegionFooter />
      <AdvibaFloater />
    </BrandThemeProvider>
  );
}
