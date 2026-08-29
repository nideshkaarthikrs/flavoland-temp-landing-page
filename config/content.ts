export const siteConfig = {
  name: "Flavoland",
  url: "https://www.flavoland.com",
  ogImage: "/og-image.jpg",
  contactEmail: "hello@flavoland.com",
  instagramUrl: "https://instagram.com/flavoland", // Update with actual IG handle
  
  // Design Theme (Warm Spice Palette)
  theme: {
    primary: "#d85a24",      // vibrant terracotta/orange
    accent: "#ff9f1c",       // deep turmeric yellow
    background: "#fff1e6",   // pale orange/peach
    text: "#2c2c2c",         // charcoal (not pure black)
    secondaryText: "#5a5a5a" // lighter charcoal for subtext
  },
  
  // Landing Page Copy
  copy: {
    headline: "Authentic products from the heart of India, delivered to your door — wherever in the world you are.",
    subheadline: "Curated regional authenticity, story-driven, and directly sourced from the best makers.",
    cta: "Join the Waitlist",
    
    comingSoon: "Coming Soon — We're currently building our catalogue",
    
    whatIsFlavoland: [
      {
        title: "Curated regional products",
        description: "We handpick the finest homely items and everyday essentials, ensuring unparalleled quality."
      },
      {
        title: "Sourced from India, starting with Tamil Nadu",
        description: "Partnering with local artisans to bring you genuine flavours."
      },
      {
        title: "Shipped internationally",
        description: "Delivering the taste of home straight to your doorstep, globally."
      }
    ],
    
    foundingMember: {
      title: "Become a Founding Member",
      subtitle: "Join the waitlist today and you're not just getting updates—you're getting priority.",
      benefits: [
        "Priority access to shop 48 hours before public launch",
        "First pick of limited-batch products",
        "Input on which products/regions launch first via a short survey",
        "Special early-access pricing for founding members"
      ]
    },
    
    consentNote: "By joining, you agree to receive updates from Flavoland. Unsubscribe anytime.",
    copyright: `© ${new Date().getFullYear()} Flavoland. All rights reserved.`
  },
  
  // Tally form config
  tallyFormUrl: "https://tally.so/embed/YOUR_FORM_ID_HERE" // Replace with your actual Tally embed link
};
