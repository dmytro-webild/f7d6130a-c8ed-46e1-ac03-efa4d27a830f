"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Phone, Shield, Wrench, Award, Star, MapPin, CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="fluid"
      cardStyle="gradient-mesh"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Adas Exclusive"
          navItems={[
            { name: "Services", id: "services" },
            { name: "Why Us", id: "why-us" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" },
            { name: "Hours", id: "hours" },
          ]}
          button={{
            text: "Call Now",            href: "tel:+17145551234"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          tag="Garden Grove ADAS Specialists"
          tagIcon={Phone}
          tagAnimation="blur-reveal"
          title="Expert Auto Repair & Diagnostics You Can Trust"
          description="Professional vehicle maintenance, advanced ADAS diagnostics, and honest recommendations. Get your car back on the road safely and efficiently. Open 7 AM – 7 PM, Monday through Sunday."
          background={{ variant: "plain" }}
          leftCarouselItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-replaces-car-engine-garage_482257-76094.jpg",              imageAlt: "Professional mechanic working on vehicle"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/truck-workshop-interior-with-tools-cart-laptop-computer-diagnostics-tool-servicing-truck-vehicles_342744-1345.jpg?_wi=1",              imageAlt: "Advanced diagnostic equipment"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-screw-cutting-machine-factory-that-makes-metal-details_645730-52.jpg?_wi=1",              imageAlt: "Modern automotive workshop"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-auto-repairman-checking-car-oil-workshop_637285-7638.jpg?_wi=1",              imageAlt: "Vehicle maintenance in progress"
            },
          ]}
          rightCarouselItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/speeding-cars-blur-blue-modern-city-rush-generated-by-ai_188544-13501.jpg?_wi=1",              imageAlt: "ADAS technology systems"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-worried-businessman-talking-with-african-american-auto-mechanic-about-costs-car-reparation-auto-repair-shop_637285-4251.jpg?_wi=1",              imageAlt: "Professional vehicle inspection"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-working-call-center_23-2149288179.jpg",              imageAlt: "Friendly customer service"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/he-is-confident-small-business-owner_637285-9324.jpg?_wi=1",              imageAlt: "Experienced technician"
            },
          ]}
          carouselPosition="right"
          buttons={[
            {
              text: "Call Now (714) 555-1234",              href: "tel:+17145551234"
            },
            {
              text: "Request Service",              href: "#contact"
            },
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="trust" data-section="trust">
        <MetricSplitMediaAbout
          tag="Why Adas Exclusive"
          tagIcon={Shield}
          title="Trusted Auto Repair Since 2015"
          description="We combine expert technicians with advanced diagnostic technology to deliver honest, reliable service. Every repair is backed by our commitment to quality, transparency, and customer satisfaction. From routine maintenance to complex ADAS diagnostics, we treat every vehicle like our own."
          metrics={[
            { value: "500+", title: "Satisfied Customers Annually" },
            { value: "24hr", title: "Average Turnaround Time" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-shot-screw-cutting-machine-factory-that-makes-metal-details_645730-52.jpg?_wi=2"
          imageAlt="Adas Exclusive workshop"
          useInvertedBackground={false}
          mediaAnimation="blur-reveal"
          metricsAnimation="blur-reveal"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentySix
          tag="Our Services"
          tagIcon={Wrench}
          tagAnimation="blur-reveal"
          title="Comprehensive Auto Repair & Diagnostics"
          description="From routine maintenance to advanced ADAS diagnostics, we offer the full range of services to keep your vehicle running safely and reliably."
          features={[
            {
              title: "Check Engine Light Diagnostics",              description: "Accurate diagnosis using state-of-the-art equipment",              imageSrc: "http://img.b2bpic.net/free-photo/truck-workshop-interior-with-tools-cart-laptop-computer-diagnostics-tool-servicing-truck-vehicles_342744-1345.jpg?_wi=2",              imageAlt: "Diagnostic scanning",              buttonIcon: CheckCircle,
              buttonHref: "#contact"
            },
            {
              title: "ADAS Specialist Services",              description: "Advanced driver-assistance systems calibration and repair",              imageSrc: "http://img.b2bpic.net/free-photo/speeding-cars-blur-blue-modern-city-rush-generated-by-ai_188544-13501.jpg?_wi=2",              imageAlt: "ADAS technology",              buttonIcon: CheckCircle,
              buttonHref: "#contact"
            },
            {
              title: "General Vehicle Diagnostics",              description: "Comprehensive system analysis for any make or model",              imageSrc: "http://img.b2bpic.net/free-photo/truck-workshop-interior-with-tools-cart-laptop-computer-diagnostics-tool-servicing-truck-vehicles_342744-1345.jpg?_wi=3",              imageAlt: "Vehicle diagnostics",              buttonIcon: CheckCircle,
              buttonHref: "#contact"
            },
            {
              title: "Pre-Purchase Vehicle Inspections",              description: "Thorough inspection before you buy",              imageSrc: "http://img.b2bpic.net/free-photo/young-worried-businessman-talking-with-african-american-auto-mechanic-about-costs-car-reparation-auto-repair-shop_637285-4251.jpg?_wi=2",              imageAlt: "Vehicle inspection",              buttonIcon: CheckCircle,
              buttonHref: "#contact"
            },
            {
              title: "Routine Auto Maintenance",              description: "Oil changes, filters, fluid checks, and preventive care",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-auto-repairman-checking-car-oil-workshop_637285-7638.jpg?_wi=2",              imageAlt: "Routine maintenance",              buttonIcon: CheckCircle,
              buttonHref: "#contact"
            },
            {
              title: "Auto Diagnosis & Inspection",              description: "Expert assessment of any automotive concern",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-screw-cutting-machine-factory-that-makes-metal-details_645730-52.jpg?_wi=3",              imageAlt: "Professional service",              buttonIcon: CheckCircle,
              buttonHref: "#contact"
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="why-us" data-section="why-us">
        <MetricSplitMediaAbout
          tag="Why Choose Adas Exclusive"
          tagIcon={Award}
          title="Garden Grove's Premier Auto Repair Authority"
          description="We specialize in ADAS (Advanced Driver-Assistance Systems) diagnostics and bring years of expertise to every repair. Our technicians stay current with the latest automotive technology, our diagnostics are transparent and honest, and our customer service is genuinely friendly. When you choose Adas Exclusive, you're choosing a trusted local partner committed to keeping your vehicle safe and roadworthy."
          metrics={[
            { value: "15+", title: "Years of Industry Experience" },
            { value: "98%", title: "Customer Satisfaction Rating" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/he-is-confident-small-business-owner_637285-9324.jpg?_wi=2"
          imageAlt="Experienced technician team"
          useInvertedBackground={false}
          mediaAnimation="blur-reveal"
          metricsAnimation="blur-reveal"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="blur-reveal"
          title="What Our Customers Say"
          description="Trusted by Garden Grove drivers for reliable service, honest diagnostics, and exceptional customer care."
          testimonials={[
            {
              id: "1",              name: "Maria Rodriguez",              handle: "@maria_r_gardengr",              testimonial: "Adas Exclusive diagnosed my check engine light in 30 minutes. Honest price, no surprises. Highly recommend!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg?_wi=1",              imageAlt: "Maria Rodriguez"
            },
            {
              id: "2",              name: "David Chen",              handle: "@davidchanmech",              testimonial: "Best auto repair shop in Garden Grove. They fixed my ADAS system perfectly. Professional and friendly.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/handsome-business-man-wearing-suit-looking-camera-smiling-broadly-with-happy-face-standing-white-background_141793-54115.jpg?_wi=1",              imageAlt: "David Chen"
            },
            {
              id: "3",              name: "Jennifer Martinez",              handle: "@jen_drives_oc",              testimonial: "I got my pre-purchase inspection done here before buying my Honda. Thorough and fair pricing. So glad I found them!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=1",              imageAlt: "Jennifer Martinez"
            },
            {
              id: "4",              name: "Michael Torres",              handle: "@michaelt_auto",              testimonial: "Open 7-7 every day is perfect for my schedule. They got me in quickly and fixed my car the same day.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg?_wi=2",              imageAlt: "Michael Torres"
            },
            {
              id: "5",              name: "Sarah Williams",              handle: "@sarahw_vw",              testimonial: "Very knowledgeable team. They explained everything in detail and helped me understand what my car needed.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/handsome-business-man-wearing-suit-looking-camera-smiling-broadly-with-happy-face-standing-white-background_141793-54115.jpg?_wi=2",              imageAlt: "Sarah Williams"
            },
            {
              id: "6",              name: "Robert Kim",              handle: "@robkimca",              testimonial: "Adas Exclusive is the real deal. Honest diagnostics, fair prices, and friendly service. This is my go-to shop now.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=2",              imageAlt: "Robert Kim"
            },
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get Your Vehicle Serviced Today"
          tagIcon={Phone}
          tagAnimation="blur-reveal"
          title="Schedule Your Service Appointment Now"
          description="Call us or submit a quick request form below. We'll confirm your appointment and get you scheduled at a time that works for you. Open 7 AM – 7 PM, Monday–Sunday."
          buttons={[
            {
              text: "Call (714) 555-1234",              href: "tel:+17145551234"
            },
            {
              text: "Request Service",              href: "#contact-form"
            },
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          tag="Trusted Local Partner"
          tagIcon={MapPin}
          title="Serving Garden Grove and Surrounding Areas"
          description="Adas Exclusive is proud to serve the Garden Grove community and neighboring cities with professional, honest auto repair services."
          names={[
            "Garden Grove",            "Santa Ana",            "Anaheim",            "Orange",            "Fountain Valley",            "Cypress",            "Stanton",            "Midway City"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={35}
          showCard={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Adas Exclusive"
          leftLink={{
            text: "Privacy Policy",            href: "#"
          }}
          rightLink={{
            text: "Terms of Service",            href: "#"
          }}
        />
      </div>
    </ThemeProvider>
  );
}
