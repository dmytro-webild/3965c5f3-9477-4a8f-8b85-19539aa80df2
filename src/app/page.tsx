"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="gradient-mesh"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "Products",          id: "products"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Manfes Pharma"
      button={{ text: "Get Started", href: "#contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain"}}
      title="Excellence in Pharmaceutical Care"
      description="Manfes Pharmaceutical Company Nigeria Limited is dedicated to providing high-quality medications and professional healthcare solutions across Nigeria."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pharmacy-shelves-filled-with-packages-pills-modern-medicine-containers-medicaments-supplements-empty-health-care-shop-with-drugs-bottles-pharmaceutical-products_482257-60606.jpg",          imageAlt: "Pharmaceutical warehouse interior"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-one-used-tablet-blister-pack-colored-background_23-2147867005.jpg",          imageAlt: "Medical blister packs"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-as-pharmacist_23-2151734587.jpg",          imageAlt: "Scientist in laboratory"},
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Your Trusted Healthcare Partner in Nigeria"
      tag="About Us"
      buttons={[
        {
          text: "Learn More",          href: "#contact"},
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",          brand: "Manfes Health",          name: "Vitality Tablets",          price: "₦2,500",          rating: 5,
          reviewCount: "120",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-covid-vaccines-with-plastic-flask-yellow-blue-background-health-lab-science-hospital-covid-color-drug-virus_179666-24440.jpg",          imageAlt: "medical bottle product"},
        {
          id: "p2",          brand: "Care Plus",          name: "Pain Relief Pack",          price: "₦1,800",          rating: 4,
          reviewCount: "89",          imageSrc: "http://img.b2bpic.net/free-photo/many-kind-medication-prepared-use-operation_1301-7797.jpg",          imageAlt: "pill box packaging"},
        {
          id: "p3",          brand: "Manfes Health",          name: "Sterile Vials",          price: "₦4,200",          rating: 5,
          reviewCount: "45",          imageSrc: "http://img.b2bpic.net/free-photo/vaccine-bottle-arrangement-green_23-2148961540.jpg",          imageAlt: "medical vials laboratory"},
      ]}
      title="Essential Medical Supplies"
      description="Explore our curated catalog of essential pharmaceuticals. Order directly for fast, reliable delivery."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Proven Quality Metrics"
      tag="Our Impact"
      metrics={[
        {
          id: "m1",          value: "15+",          description: "Years in Nigeria"},
        {
          id: "m2",          value: "500+",          description: "Hospitals Supplied"},
        {
          id: "m3",          value: "99.9%",          description: "Product Purity"},
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "HealthCare Nigeria",        "Lagos General Hospital",        "Abuja Clinic"]}
      title="Trusted by Healthcare Providers"
      description="We partner with leading institutions across Nigeria to ensure reliable medical access."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",          title: "How can I order medications?",          content: "You can select products from our catalog and submit an order request directly through our contact form."},
        {
          id: "f2",          title: "What is the delivery timeline?",          content: "We offer same-day or next-day delivery depending on your location in Nigeria."},
      ]}
      title="Frequently Asked Questions"
      faqsAnimation="slide-up"
      description="Answers to common questions regarding our pharmaceutical products and services."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Submit Your Order or Inquiry"
      description="Our team is ready to assist with your medical requirements. Send us a message today."
      inputs={[
        {
          name: "name",          type: "text",          placeholder: "Full Name",          required: true,
        },
        {
          name: "email",          type: "email",          placeholder: "Email Address",          required: true,
        },
      ]}
      textarea={{
        name: "message",        placeholder: "Additional notes...",        rows: 4,
        required: false,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/female-drugstore-employee-helping-senior-person-with-prescription-refill-recommending-pills_482257-135083.jpg"
      imageAlt="pharmacy customer service"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/medical-worker-is-making-notes-about-serviceability-cebtrifuge_645730-126.jpg"
      logoText="Manfes Pharma"
      columns={[
        {
          title: "Company",          items: [
            {
              label: "About Us",              href: "#about"},
            {
              label: "Contact",              href: "#contact"},
          ],
        },
      ]}
      imageAlt="pharmacy warehouse interior"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
