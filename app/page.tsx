'use client';

import { AnimatePresence } from 'framer-motion';
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import TeamSection from '@/components/TeamSection';
import ProjectGallery from '@/components/ProjectGallery';
import ContactSection from '@/components/ContactSection';
import LogoCarousel from '@/components/LogoCarousel';
import ExitIntentPopup from '@/components/ExitIntentPopup';
import { useExitIntent } from '@/hooks/useExitIntent';
import { config } from '@/lib/config';
import { organizationSchema, servicesSchema } from '@/lib/seo-config';

export default function Home() {
  const { showExitIntent, closeExitIntent } = useExitIntent({
    enabled: true,
    delay: 500,
    sensitivity: 20
  });
  const servicesData = [
    {
      title: "Gros Œuvre",
      subtitle: "Construction et structure",
      content: "Réalisation de fondations, dalles béton, murs porteurs, cloisons, escaliers en béton. Expertise complète en gros œuvre pour tous vos projets de construction.",
      image: "/macon.png",
      gradientFrom: "#ff7e5f",
      gradientTo: "#feb47b"
    },
    {
      title: "Sol Dur",
      subtitle: "Revêtements et finitions",
      content: "Pose de carrelage, béton ciré, chapes, ragréage. Spécialisation dans tous types de sols durs pour intérieur et extérieur.",
      image: "/joint-de-pierre.png",
      gradientFrom: "#667eea",
      gradientTo: "#764ba2"
    },
    {
      title: "Plâtrerie",
      subtitle: "Cloisons et finitions",
      content: "Pose de cloisons, doublages, plafonds suspendus, enduits de finition. Travaux de plâtrerie traditionnelle et moderne.",
      image: "/extension.png",
      gradientFrom: "#28a745",
      gradientTo: "#20c997"
    },
    {
      title: "Rénovation",
      subtitle: "Remise à neuf complète",
      content: "Rénovation complète de bâtiments, mise aux normes, modernisation. Nous redonnons vie à vos espaces avec expertise.",
      image: "/facade.png",
      gradientFrom: "#fd7e14",
      gradientTo: "#ffc107"
    },
    {
      title: "Construction",
      subtitle: "Projets neufs",
      content: "Construction de bâtiments neufs, extensions, surélévations. Accompagnement complet de votre projet de A à Z.",
      image: "/assainissement.png",
      gradientFrom: "#6f42c1",
      gradientTo: "#e83e8c"
    },
    {
      title: "Aménagement",
      subtitle: "Espaces sur mesure",
      content: "Aménagement d'espaces intérieurs et extérieurs, création d'espaces fonctionnels adaptés à vos besoins.",
      image: "/terrassement.png",
      gradientFrom: "#17a2b8",
      gradientTo: "#6c757d"
    }
  ];



  const contactInfo = {
    address: "Île-de-France\nIntervention dans tous les départements\nParis et région parisienne",
    phone: "06 49 09 68 33",
    email: "contact@slbatiment.fr",
    mapEmbedUrl: "https://maps.google.com/maps?q=Île-de-France,France&t=&z=9&ie=UTF8&iwloc=&output=embed"
  };

  return (
    <div>
      {/* Données structurées JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema),
        }}
      />
      
      <Hero config={config.hero} />
      <LogoCarousel config={config.partners} speed={30} />
      <AboutSection
        id="expertise"
        smallTitle={config.about.sections[0].smallTitle}
        title={config.about.sections[0].title}
        subtitle={config.about.sections[0].subtitle}
        content={config.about.sections[0].content}
        image={config.about.sections[0].image}
        gradientFrom={config.about.sections[0].gradientFrom}
        gradientTo={config.about.sections[0].gradientTo}
        buttonText={config.about.sections[0].buttonText}
        buttonHref={config.about.sections[0].buttonHref}
        reversed={config.about.sections[0].reversed}
      />
      <ServicesSection id="services" cards={servicesData} />
      <ProjectGallery id="realisations" config={config.gallery} />
      <AboutSection
        smallTitle={config.about.sections[1].smallTitle}
        title={config.about.sections[1].title}
        subtitle={config.about.sections[1].subtitle}
        content={config.about.sections[1].content}
        image={config.about.sections[1].image}
        gradientFrom={config.about.sections[1].gradientFrom}
        gradientTo={config.about.sections[1].gradientTo}
        buttonText={config.about.sections[1].buttonText}
        buttonHref={config.about.sections[1].buttonHref}
        reversed={config.about.sections[1].reversed}
      />
      <TeamSection id="equipe" config={config.team} />
      <ContactSection 
        id="contact"
        title="Contactez-nous"
        subtitle="Parlons de votre projet de gros œuvre, sol dur ou plâtrerie en Île-de-France"
        contactInfo={contactInfo} 
      />

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitIntent && (
          <ExitIntentPopup onClose={closeExitIntent} />
        )}
      </AnimatePresence>
    </div>
  );
}
