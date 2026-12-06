
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "hi";

const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      products: "Products",
      terracotta: "Terracotta Studio",
      projects: "Projects",
      whyChoose: "Why Choose Us",
      displayYard: "Display Yard",
      contact: "Contact",
      call: "Call Now",
      quote: "Get a Quote",
      catalogue: "View full catalogue",
      close: "Close menu",
      open: "Open menu",
      productCategories: "Show product categories",
    },
    home: {
      heroEyebrow: "Construction materials · Rau, Indore",
      heroLines: ["Building better spaces.", "One quality material", "at a time."],
      heroDescription: "Discover premium construction materials backed by 12+ years of industry experience. From AAC blocks to architectural jalis, we bring quality, reliability and value to every project.",
      exploreProducts: "Explore Our Products",
      bestPrice: "Get Best Price",
      visitYard: "Visit Our Display Yard",
      stats: ["12+ Years Experience", "180+ Completed Sites", "Wholesale & Retail", "Expert Installation"],
      yearsTrust: "Years of trust",
      aboutEyebrow: "About the company",
      aboutTitle: "Quality you can trust. Experience you can rely on.",
      aboutDescription: "supplies construction materials for homes, commercial buildings and infrastructure requirements across Indore. For more than 12 years, builders, contractors, architects and home owners have relied on us for dependable materials at competitive prices.",
      aboutPoints: [
        "12+ years of industry experience",
        "Carefully selected product quality",
        "Competitive pricing",
        "Wholesale & retail supply",
        "Expert installation services",
        "Physical product display yard",
      ],
      discoverStory: "Discover Our Story",
      productsEyebrow: "Our products",
      productsTitle: "Ten categories. One trusted source.",
      productsIntro: "From walling blocks to architectural jalis — explore our range and request the latest price on WhatsApp.",
      fullCatalogue: "Full catalogue",
      applicationsEyebrow: "Featured applications",
      applicationsTitle: "Where our materials make a difference.",
      applications: [
        { title: "Residential Construction", text: "AAC blocks, bricks and adhesives for strong, well-finished homes." },
        { title: "Commercial Buildings", text: "Dependable walling and facade materials for shops, offices and complexes." },
        { title: "Exterior Architecture", text: "Cladding bricks and terracotta jali for elevations with character." },
        { title: "Landscaping", text: "Paver blocks for driveways, walkways, courtyards and gardens." },
        { title: "Boundary Walls", text: "Red and fly ash bricks with jali accents for secure, attractive boundaries." },
        { title: "Modern Architectural Design", text: "Natural materials that bring light, shadow and warmth to modern spaces." },
      ],
      projectsEyebrow: "Projects & gallery",
      projectsTitle: "180+ sites. Countless possibilities.",
      projectsIntro: "A look at materials from our yard and ideas for how they come together on site.",
      viewProjects: "View all projects",
      faqEyebrow: "FAQ",
      faqTitle: "Questions, answered.",
      faqIntro: "Can't find what you need? Message us on WhatsApp — we reply quickly.",
    },
    shared: {
      yearsExperience: "Years of Experience",
      completedSites: "Successfully Completed Sites",
      productCategories: "Product Categories",
      wholesaleRetail: "Wholesale & Retail Supply",
      whyEyebrow: "Why choose us",
      whyTitle: "More than materials. A commitment to quality.",
      qualityQuote: "“See, Touch & Experience Quality Before Buying!”",
      features: [
        { title: "Premium Quality", description: "Carefully selected materials that meet the standards your project deserves." },
        { title: "Competitive Prices", description: "Fair, market-aligned rates with the best quotation for your quantity." },
        { title: "Wholesale & Retail Supply", description: "From a single home to large sites — we supply the quantity you need." },
        { title: "Expert Installation Services", description: "Skilled installation support so materials perform as intended." },
        { title: "Live Product Display Yard", description: "See, touch and compare materials in person at Rau, Indore." },
        { title: "Experienced Business Support", description: "12+ years of guidance to help you choose the right material." },
      ],
      displayEyebrow: "Display yard",
      displayTitle: "Don't just see the quality. Experience it.",
      displayIntro: "Visit our display yard to explore materials in person, compare products and make confident decisions for your next project.",
      directions: "Get Directions",
      scheduleWhatsApp: "Schedule on WhatsApp",
      planVisit: "Plan your visit",
      planVisitDescription: "Tell us when you'd like to come and what you want to see.",
      quickActions: [
        { title: "Catalogue", description: "Browse our full WhatsApp product catalogue." },
        { title: "Price", description: "Request the latest quotation for your project." },
        { title: "Visit", description: "Schedule a visit to our display yard." },
      ],
      clientVoices: "Client voices",
      trustTitle: "Built on trust, site after site.",
      feedbackPrompt: "Worked with us on your project? We'd love to hear about it.",
      shareFeedback: "Share your feedback",
      faq: [
        { q: "Which construction materials do you provide?", a: "We supply AAC blocks, terracotta jali, cladding bricks, paver blocks, red bricks, fly ash bricks, cover blocks, roofing tiles (kavelu), aggregates and construction adhesives." },
        { q: "Do you offer wholesale and retail supply?", a: "Yes. We supply both wholesale quantities for builders and contractors and retail quantities for individual home owners." },
        { q: "Can I visit your display yard?", a: "Absolutely. Visit our display yard to see, touch and compare materials before you buy. Message us on WhatsApp to schedule your visit." },
        { q: "Do you provide installation services?", a: "Yes, we provide expert installation services. Share your requirement with us and our team will guide you." },
        { q: "How can I get product pricing?", a: "Prices change with market rates and quantity, so we share the latest price on request. Tap “Request Latest Price” on any product or send us a WhatsApp message." },
        { q: "Can I request a quotation for bulk orders?", a: "Yes. Fill in the quotation form with the product, approximate quantity and delivery location, and we will get back to you with the best quotation." },
        { q: "How can I contact your team?", a: "Call or WhatsApp us, or send an enquiry through the contact form." },
        { q: "Where is your business located?", a: "Visit our display yard in Rau, Indore." },
      ],
      ctaEyebrow: "Start your project",
      ctaTitle: "Your project deserves quality you can trust.",
      ctaDescription: "Tell us what you're building. Our team will help you explore the right materials and get the best quotation.",
      whatsappUs: "WhatsApp Us",
      visitDisplay: "Visit Display Yard",
      getQuote: "Get a Quote",
    },
  },

  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      products: "उत्पाद",
      terracotta: "टेराकोटा स्टूडियो",
      projects: "प्रोजेक्ट",
      whyChoose: "हमें क्यों चुनें",
      displayYard: "डिस्प्ले यार्ड",
      contact: "संपर्क करें",
      call: "अभी कॉल करें",
      quote: "मूल्य जानें",
      catalogue: "पूरी उत्पाद सूची देखें",
      close: "मेन्यू बंद करें",
      open: "मेन्यू खोलें",
      productCategories: "उत्पाद श्रेणियां दिखाएं",
    },
    home: {
      heroEyebrow: "निर्माण सामग्री · राऊ, इंदौर",
      heroLines: ["बेहतर निर्माण की शुरुआत।", "बेहतरीन गुणवत्ता की सामग्री,", "हर कदम पर।"],
      heroDescription: "12+ वर्षों के अनुभव के साथ प्रीमियम निर्माण सामग्री प्राप्त करें। AAC ब्लॉक्स से लेकर आर्किटेक्चरल जालियों तक, हम आपके हर प्रोजेक्ट के लिए गुणवत्ता, भरोसा और सही मूल्य प्रदान करते हैं।",
      exploreProducts: "हमारे उत्पाद देखें",
      bestPrice: "सर्वश्रेष्ठ मूल्य जानें",
      visitYard: "हमारा डिस्प्ले यार्ड देखें",
      stats: ["12+ वर्षों का अनुभव", "180+ पूरे किए गए साइट", "थोक एवं खुदरा सप्लाई", "विशेषज्ञ इंस्टॉलेशन"],
      yearsTrust: "वर्षों का भरोसा",
      aboutEyebrow: "हमारी कंपनी के बारे में",
      aboutTitle: "गुणवत्ता पर भरोसा। अनुभव पर विश्वास।",
      aboutDescription: "इंदौर में घरों, कमर्शियल इमारतों और इंफ्रास्ट्रक्चर की जरूरतों के लिए निर्माण सामग्री उपलब्ध कराते हैं। 12 से अधिक वर्षों से बिल्डर्स, कॉन्ट्रैक्टर्स, आर्किटेक्ट्स और घर बनाने वाले ग्राहक हम पर भरोसा करते आए हैं।",
      aboutPoints: [
        "12+ वर्षों का इंडस्ट्री अनुभव",
        "चुनिंदा और भरोसेमंद उत्पाद गुणवत्ता",
        "उचित और प्रतिस्पर्धी कीमतें",
        "थोक एवं खुदरा सप्लाई",
        "विशेषज्ञ इंस्टॉलेशन सेवाएं",
        "सामग्री देखने के लिए अपना डिस्प्ले यार्ड",
      ],
      discoverStory: "हमारी कहानी जानें",
      productsEyebrow: "हमारे उत्पाद",
      productsTitle: "दस श्रेणियां। भरोसे का एक नाम।",
      productsIntro: "दीवार बनाने वाले ब्लॉक्स से लेकर आर्किटेक्चरल जालियों तक — हमारे उत्पाद देखें और WhatsApp पर नवीनतम कीमत जानें।",
      fullCatalogue: "पूरी उत्पाद सूची",
      applicationsEyebrow: "उत्पादों के उपयोग",
      applicationsTitle: "जहां हमारी सामग्री बनाती है फर्क।",
      applications: [
        { title: "आवासीय निर्माण", text: "मजबूत और बेहतर फिनिश वाले घरों के लिए AAC ब्लॉक्स, ईंटें और एडहेसिव।" },
        { title: "कमर्शियल इमारतें", text: "दुकानों, ऑफिस और कॉम्प्लेक्स के लिए भरोसेमंद दीवार और फसाड सामग्री।" },
        { title: "बाहरी वास्तुकला", text: "इमारतों के आकर्षक बाहरी लुक के लिए क्लैडिंग ब्रिक्स और टेराकोटा जाली।" },
        { title: "लैंडस्केपिंग", text: "ड्राइववे, रास्तों, आंगन और बगीचों के लिए पेवर ब्लॉक्स।" },
        { title: "बाउंड्री वॉल", text: "सुरक्षित और सुंदर बाउंड्री के लिए लाल ईंटें, फ्लाई ऐश ईंटें और जाली।" },
        { title: "आधुनिक आर्किटेक्चरल डिजाइन", text: "आधुनिक जगहों में रोशनी, छाया और प्राकृतिक सुंदरता जोड़ने वाली सामग्री।" },
      ],
      projectsEyebrow: "प्रोजेक्ट और गैलरी",
      projectsTitle: "180+ साइट्स। अनगिनत संभावनाएं।",
      projectsIntro: "हमारे यार्ड की सामग्री और साइट पर उनके उपयोग की कुछ झलकियां।",
      viewProjects: "सभी प्रोजेक्ट देखें",
      faqEyebrow: "अक्सर पूछे जाने वाले सवाल",
      faqTitle: "आपके सवालों के जवाब।",
      faqIntro: "आपको जानकारी नहीं मिली? WhatsApp पर संदेश भेजें — हम जल्द जवाब देंगे।",
    },
    shared: {
      yearsExperience: "वर्षों का अनुभव",
      completedSites: "सफलतापूर्वक पूरे किए गए साइट",
      productCategories: "उत्पाद श्रेणियां",
      wholesaleRetail: "थोक एवं खुदरा सप्लाई",
      whyEyebrow: "हमें क्यों चुनें",
      whyTitle: "सिर्फ सामग्री नहीं, गुणवत्ता के प्रति प्रतिबद्धता।",
      qualityQuote: "“खरीदने से पहले गुणवत्ता को देखें, छुएं और परखें!”",
      features: [
        { title: "प्रीमियम गुणवत्ता", description: "आपके प्रोजेक्ट के मानकों के अनुरूप चुनी गई भरोसेमंद सामग्री।" },
        { title: "उचित कीमतें", description: "आपकी जरूरत और मात्रा के अनुसार प्रतिस्पर्धी और उचित मूल्य।" },
        { title: "थोक एवं खुदरा सप्लाई", description: "एक घर हो या बड़ा प्रोजेक्ट — जरूरत के अनुसार सामग्री उपलब्ध।" },
        { title: "विशेषज्ञ इंस्टॉलेशन सेवाएं", description: "सामग्री का सही उपयोग सुनिश्चित करने के लिए कुशल इंस्टॉलेशन सहायता।" },
        { title: "लाइव प्रोडक्ट डिस्प्ले यार्ड", description: "राऊ, इंदौर में सामग्री को सामने से देखें, छुएं और तुलना करें।" },
        { title: "अनुभवी व्यावसायिक सहायता", description: "सही सामग्री चुनने के लिए 12+ वर्षों का अनुभव और मार्गदर्शन।" },
      ],
      displayEyebrow: "डिस्प्ले यार्ड",
      displayTitle: "सिर्फ गुणवत्ता देखें नहीं, उसका अनुभव भी करें।",
      displayIntro: "हमारे डिस्प्ले यार्ड पर आएं, सामग्री को करीब से देखें, उत्पादों की तुलना करें और अपने अगले प्रोजेक्ट के लिए सही निर्णय लें।",
      directions: "रास्ता देखें",
      scheduleWhatsApp: "WhatsApp पर समय तय करें",
      planVisit: "अपनी विज़िट तय करें",
      planVisitDescription: "बताएं कि आप कब आना चाहते हैं और कौन-से उत्पाद देखना चाहते हैं।",
      quickActions: [
        { title: "कैटलॉग", description: "हमारा पूरा WhatsApp उत्पाद कैटलॉग देखें।" },
        { title: "कीमत", description: "अपने प्रोजेक्ट के लिए नवीनतम कोटेशन मांगें।" },
        { title: "विज़िट", description: "हमारे डिस्प्ले यार्ड पर आने का समय तय करें।" },
      ],
      clientVoices: "ग्राहकों की राय",
      trustTitle: "हर प्रोजेक्ट के साथ मजबूत होता भरोसा।",
      feedbackPrompt: "क्या आपने हमारे साथ कोई प्रोजेक्ट किया है? अपना अनुभव साझा करें।",
      shareFeedback: "अपनी राय साझा करें",
      faq: [
        { q: "आप कौन-कौन सी निर्माण सामग्री उपलब्ध कराते हैं?", a: "हम AAC ब्लॉक्स, टेराकोटा जाली, क्लैडिंग ब्रिक्स, पेवर ब्लॉक्स, लाल ईंटें, फ्लाई ऐश ईंटें, कवर ब्लॉक्स, छत की खपरैल (कवेलू), एग्रीगेट्स और कंस्ट्रक्शन एडहेसिव उपलब्ध कराते हैं।" },
        { q: "क्या आप थोक और खुदरा दोनों सप्लाई करते हैं?", a: "हां। हम बिल्डर्स और कॉन्ट्रैक्टर्स के लिए थोक मात्रा में और व्यक्तिगत घर मालिकों के लिए खुदरा मात्रा में सामग्री उपलब्ध कराते हैं।" },
        { q: "क्या मैं आपका डिस्प्ले यार्ड देखने आ सकता हूं?", a: "बिल्कुल। खरीदने से पहले सामग्री देखने, छूने और तुलना करने के लिए हमारे डिस्प्ले यार्ड पर आएं। अपनी विज़िट तय करने के लिए WhatsApp पर संदेश भेजें।" },
        { q: "क्या आप इंस्टॉलेशन सेवाएं भी देते हैं?", a: "हां, हम विशेषज्ञ इंस्टॉलेशन सेवाएं प्रदान करते हैं। अपनी जरूरत बताएं, हमारी टीम आपको मार्गदर्शन देगी।" },
        { q: "उत्पादों की कीमत कैसे पता कर सकते हैं?", a: "कीमतें बाजार और मात्रा के अनुसार बदलती हैं। नवीनतम कीमत जानने के लिए किसी भी उत्पाद पर “नवीनतम कीमत मांगें” चुनें या WhatsApp पर संदेश भेजें।" },
        { q: "क्या बड़ी मात्रा के ऑर्डर के लिए कोटेशन मिल सकता है?", a: "हां। कोटेशन फॉर्म में उत्पाद, अनुमानित मात्रा और डिलीवरी स्थान भरें। हमारी टीम आपको उचित कोटेशन के साथ जवाब देगी।" },
        { q: "आपकी टीम से संपर्क कैसे करें?", a: "हमें कॉल या WhatsApp करें, या वेबसाइट के संपर्क फॉर्म से अपनी पूछताछ भेजें।" },
        { q: "आपका व्यवसाय कहां स्थित है?", a: "हमारा डिस्प्ले यार्ड राऊ, इंदौर में स्थित है।" },
      ],
      ctaEyebrow: "अपने प्रोजेक्ट की शुरुआत करें",
      ctaTitle: "आपके प्रोजेक्ट को ऐसी गुणवत्ता चाहिए जिस पर आप भरोसा कर सकें।",
      ctaDescription: "बताएं कि आप क्या बना रहे हैं। सही सामग्री चुनने और बेहतर कोटेशन पाने में हमारी टीम आपकी मदद करेगी।",
      whatsappUs: "WhatsApp करें",
      visitDisplay: "डिस्प्ले यार्ड आएं",
      getQuote: "कोटेशन प्राप्त करें",
    },
  },
} as const;

type TranslationDictionary = typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const STORAGE_KEY = "shrii-ram-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem(STORAGE_KEY);
      if (savedLanguage === "en" || savedLanguage === "hi") {
        setLanguageState(savedLanguage);
      }
    } catch {
      // English remains the default.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Language still works for this session.
    }
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
