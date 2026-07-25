import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "hi" | "mr";

type Dict = Record<string, string>;

const en: Dict = {
  "nav.home": "Home",
  "nav.about": "About Us",
  "nav.services": "Services",
  "nav.jobs": "Job Openings",
  "nav.contact": "Contact Us",
  "nav.apply": "Apply for Job",
  "nav.post": "Post a Job",

  "hero.title": "Find Work, Find Workers — Easy & Fast",
  "hero.subtitle":
    "Trusted staffing partner for factories, construction, housekeeping and security.",
  "hero.apply": "Apply Now",
  "hero.jobs": "View Job Openings",

  "directors.title": "Our Directors",
  "directors.subtitle": "The people leading us forward",
  "director.1.name": "Suman  Rangari ",
  "director.1.role": " Co-Founder & Director",
  "director.2.name": "Santosh  Rangari",
  "director.2.role": "Chief Financial Officer",
  "director.3.name": "Monika Rangari",
  "director.3.role": "Chief Operating Officer ",

  "services.title": "What We Do",
  "services.subtitle": "Simple, honest, reliable staffing services",
  "service.manpower.title": "Manpower Supply",
  "service.manpower.desc": "Workers ready for factories and sites.",
  "service.skilled.title": "Skilled Labour",
  "service.skilled.desc": "Trained technicians and operators.",
  "service.unskilled.title": "Unskilled Labour",
  "service.unskilled.desc": "Helpers, loaders and site workers.",
  "service.housekeeping.title": "Housekeeping Staff",
  "service.housekeeping.desc": "Cleaning and facility staff.",
  "service.security.title": "Security Staff",
  "service.security.desc": "Trained guards and supervisors.",
  "service.recruitment.title": "Recruitment Services",
  "service.recruitment.desc": "End-to-end hiring support.",

  "jobs.title": "Job Openings",
  "jobs.subtitle": "Tap Apply on any job you like",
  "jobs.filter.category": "Category",
  "jobs.filter.location": "Location",
  "jobs.filter.all": "All",
  "jobs.apply": "Apply",
  "jobs.salary": "Salary",
  "jobs.location": "Location",
  "jobs.viewAll": "View All Jobs",

  "apply.title": "Apply for a Job",
  "apply.subtitle": "Fill this short form. We will call you.",
  "apply.name": "Your Name",
  "apply.phone": "Phone Number",
  "apply.job": "Job Applied For",
  "apply.resume": "Upload Resume (PDF or Photo)",
  "apply.chooseFile": "Choose File",
  "apply.submit": "Submit Application",
  "apply.success": "Thank you! We will contact you soon.",

  "contact.title": "Contact Us",
  "contact.subtitle": "Come visit or call us anytime",
  "contact.name": "Your Name",
  "contact.phone": "Phone",
  "contact.message": "Message",
  "contact.send": "Send Message",
  "contact.address": "Address",
  "contact.call": "Call",
  "contact.whatsapp": "WhatsApp",
  "contact.email": "Email",
  "contact.sent": "Message sent. Thank you!",

  "about.title": "About Us",
  "about.subtitle": "Connecting workers with good jobs since 2005",
  "about.p1":
    "We are a trusted manpower and staffing agency serving factories, construction sites, hotels and offices across Maharashtra.",
  "about.p2":
    "Our mission is simple — bring good workers to good workplaces. Fast. Fair. Reliable.",
  "about.stat.workers": "Workers Placed",
  "about.stat.companies": "Partner Companies",
  "about.stat.years": "Years of Trust",

  "footer.quickLinks": "Quick Links",
  "footer.language": "Language",
  "footer.follow": "Follow Us",
  "footer.address": "123 Industrial Road, Pune, Maharashtra 411001",
  "footer.rights": "All rights reserved.",
  "footer.admin": "Admin Login",

  "job.title.helper": "Machine Helper",
  "job.title.electrician": "Electrician",
  "job.title.security": "Security Guard",
  "job.title.housekeeping": "Housekeeping Staff",
  "job.title.driver": "Delivery Driver",
  "job.title.welder": "Welder",
  "job.title.packer": "Packing Worker",
  "job.title.loader": "Loader / Unloader",

  "loc.pune": "Pune",
  "loc.mumbai": "Mumbai",
  "loc.nashik": "Nashik",
  "loc.aurangabad": "Aurangabad",

  "cat.factory": "Factory",
  "cat.security": "Security",
  "cat.housekeeping": "Housekeeping",
  "cat.driver": "Driver",
  "cat.skilled": "Skilled",
};

const hi: Dict = {
  "nav.home": "होम",
  "nav.about": "हमारे बारे में",
  "nav.services": "सेवाएँ",
  "nav.jobs": "नौकरियाँ",
  "nav.contact": "संपर्क करें",
  "nav.apply": "नौकरी के लिए आवेदन",
  "nav.post": "नौकरी पोस्ट करें",

  "hero.title": "काम पाएं, कामगार पाएं — आसान और तेज़",
  "hero.subtitle": "फैक्ट्री, निर्माण, हाउसकीपिंग और सुरक्षा के लिए भरोसेमंद स्टाफिंग साथी।",
  "hero.apply": "अभी आवेदन करें",
  "hero.jobs": "नौकरियाँ देखें",

  "directors.title": "हमारे निदेशक",
  "directors.subtitle": "हमें आगे ले जाने वाले लोग",
  "director.1.name": "राजेश शर्मा",
  "director.1.role": "प्रबंध निदेशक",
  "director.2.name": "प्रिया देशमुख",
  "director.2.role": "निदेशक — संचालन",
  "director.3.name": "अनिल वर्मा",
  "director.3.role": "निदेशक — भर्ती",

  "services.title": "हम क्या करते हैं",
  "services.subtitle": "सरल, ईमानदार और भरोसेमंद स्टाफिंग सेवाएँ",
  "service.manpower.title": "मैनपावर सप्लाई",
  "service.manpower.desc": "फैक्ट्री और साइट के लिए तैयार कामगार।",
  "service.skilled.title": "कुशल श्रमिक",
  "service.skilled.desc": "प्रशिक्षित तकनीशियन और ऑपरेटर।",
  "service.unskilled.title": "अकुशल श्रमिक",
  "service.unskilled.desc": "हेल्पर, लोडर और साइट वर्कर।",
  "service.housekeeping.title": "हाउसकीपिंग स्टाफ",
  "service.housekeeping.desc": "सफाई और सुविधा कर्मचारी।",
  "service.security.title": "सुरक्षा स्टाफ",
  "service.security.desc": "प्रशिक्षित गार्ड और सुपरवाइज़र।",
  "service.recruitment.title": "भर्ती सेवाएँ",
  "service.recruitment.desc": "पूर्ण हायरिंग सहायता।",

  "jobs.title": "नौकरियाँ",
  "jobs.subtitle": "पसंद की नौकरी पर अप्लाई दबाएँ",
  "jobs.filter.category": "श्रेणी",
  "jobs.filter.location": "स्थान",
  "jobs.filter.all": "सभी",
  "jobs.apply": "आवेदन करें",
  "jobs.salary": "वेतन",
  "jobs.location": "स्थान",
  "jobs.viewAll": "सभी नौकरियाँ देखें",

  "apply.title": "नौकरी के लिए आवेदन",
  "apply.subtitle": "यह छोटा फॉर्म भरें। हम आपको कॉल करेंगे।",
  "apply.name": "आपका नाम",
  "apply.phone": "फोन नंबर",
  "apply.job": "नौकरी",
  "apply.resume": "रिज्यूमे अपलोड (PDF या फोटो)",
  "apply.chooseFile": "फाइल चुनें",
  "apply.submit": "आवेदन भेजें",
  "apply.success": "धन्यवाद! हम जल्द संपर्क करेंगे।",

  "contact.title": "संपर्क करें",
  "contact.subtitle": "कभी भी आएं या कॉल करें",
  "contact.name": "आपका नाम",
  "contact.phone": "फोन",
  "contact.message": "संदेश",
  "contact.send": "संदेश भेजें",
  "contact.address": "पता",
  "contact.call": "कॉल",
  "contact.whatsapp": "व्हाट्सएप",
  "contact.email": "ईमेल",
  "contact.sent": "संदेश भेज दिया। धन्यवाद!",

  "about.title": "हमारे बारे में",
  "about.subtitle": "2005 से अच्छे कामगारों को अच्छी नौकरियों से जोड़ रहे हैं",
  "about.p1":
    "हम महाराष्ट्र भर की फैक्ट्रियों, निर्माण साइटों, होटलों और कार्यालयों के लिए एक भरोसेमंद मैनपावर एजेंसी हैं।",
  "about.p2": "हमारा मिशन सरल है — अच्छे कामगारों को अच्छी जगह पहुँचाना। तेज़। सही। भरोसेमंद।",
  "about.stat.workers": "कामगारों को नौकरी",
  "about.stat.companies": "साझेदार कंपनियाँ",
  "about.stat.years": "वर्षों का भरोसा",

  "footer.quickLinks": "त्वरित लिंक",
  "footer.language": "भाषा",
  "footer.follow": "हमें फॉलो करें",
  "footer.address": "123 इंडस्ट्रियल रोड, पुणे, महाराष्ट्र 411001",
  "footer.rights": "सर्वाधिकार सुरक्षित।",
  "footer.admin": "एडमिन लॉगिन",

  "job.title.helper": "मशीन हेल्पर",
  "job.title.electrician": "इलेक्ट्रीशियन",
  "job.title.security": "सुरक्षा गार्ड",
  "job.title.housekeeping": "हाउसकीपिंग स्टाफ",
  "job.title.driver": "डिलीवरी ड्राइवर",
  "job.title.welder": "वेल्डर",
  "job.title.packer": "पैकिंग वर्कर",
  "job.title.loader": "लोडर / अनलोडर",

  "loc.pune": "पुणे",
  "loc.mumbai": "मुंबई",
  "loc.nashik": "नाशिक",
  "loc.aurangabad": "औरंगाबाद",

  "cat.factory": "फैक्ट्री",
  "cat.security": "सुरक्षा",
  "cat.housekeeping": "हाउसकीपिंग",
  "cat.driver": "ड्राइवर",
  "cat.skilled": "कुशल",
};

const mr: Dict = {
  "nav.home": "मुख्यपृष्ठ",
  "nav.about": "आमच्याविषयी",
  "nav.services": "सेवा",
  "nav.jobs": "नोकऱ्या",
  "nav.contact": "संपर्क",
  "nav.apply": "नोकरीसाठी अर्ज",
  "nav.post": "नोकरी पोस्ट करा",

  "hero.title": "काम मिळवा, कामगार मिळवा — सोपे आणि जलद",
  "hero.subtitle": "कारखाने, बांधकाम, हाऊसकीपिंग आणि सुरक्षेसाठी विश्वासार्ह स्टाफिंग भागीदार.",
  "hero.apply": "आत्ता अर्ज करा",
  "hero.jobs": "नोकऱ्या पहा",

  "directors.title": "आमचे संचालक",
  "directors.subtitle": "आम्हाला पुढे नेणारी माणसे",
  "director.1.name": "राजेश शर्मा",
  "director.1.role": "व्यवस्थापकीय संचालक",
  "director.2.name": "प्रिया देशमुख",
  "director.2.role": "संचालक — कामकाज",
  "director.3.name": "अनिल वर्मा",
  "director.3.role": "संचालक — भरती",

  "services.title": "आम्ही काय करतो",
  "services.subtitle": "साधे, प्रामाणिक आणि विश्वासार्ह स्टाफिंग",
  "service.manpower.title": "मनुष्यबळ पुरवठा",
  "service.manpower.desc": "कारखाने आणि साईटसाठी तयार कामगार.",
  "service.skilled.title": "कुशल कामगार",
  "service.skilled.desc": "प्रशिक्षित तंत्रज्ञ आणि ऑपरेटर.",
  "service.unskilled.title": "अकुशल कामगार",
  "service.unskilled.desc": "मदतनीस, लोडर आणि साईट वर्कर.",
  "service.housekeeping.title": "हाऊसकीपिंग स्टाफ",
  "service.housekeeping.desc": "स्वच्छता आणि सुविधा कर्मचारी.",
  "service.security.title": "सुरक्षा स्टाफ",
  "service.security.desc": "प्रशिक्षित रक्षक आणि सुपरवायझर.",
  "service.recruitment.title": "भरती सेवा",
  "service.recruitment.desc": "पूर्ण नोकरभरती सहाय्य.",

  "jobs.title": "नोकऱ्या",
  "jobs.subtitle": "आवडत्या नोकरीवर अर्ज दाबा",
  "jobs.filter.category": "श्रेणी",
  "jobs.filter.location": "स्थान",
  "jobs.filter.all": "सर्व",
  "jobs.apply": "अर्ज करा",
  "jobs.salary": "पगार",
  "jobs.location": "स्थान",
  "jobs.viewAll": "सर्व नोकऱ्या पहा",

  "apply.title": "नोकरीसाठी अर्ज",
  "apply.subtitle": "हा छोटा फॉर्म भरा. आम्ही तुम्हाला कॉल करू.",
  "apply.name": "तुमचे नाव",
  "apply.phone": "फोन नंबर",
  "apply.job": "नोकरी",
  "apply.resume": "रेझ्युमे अपलोड (PDF किंवा फोटो)",
  "apply.chooseFile": "फाईल निवडा",
  "apply.submit": "अर्ज पाठवा",
  "apply.success": "धन्यवाद! आम्ही लवकरच संपर्क करू.",

  "contact.title": "संपर्क",
  "contact.subtitle": "कधीही या किंवा कॉल करा",
  "contact.name": "तुमचे नाव",
  "contact.phone": "फोन",
  "contact.message": "संदेश",
  "contact.send": "संदेश पाठवा",
  "contact.address": "पत्ता",
  "contact.call": "कॉल",
  "contact.whatsapp": "व्हॉट्सअॅप",
  "contact.email": "ईमेल",
  "contact.sent": "संदेश पाठवला. धन्यवाद!",

  "about.title": "आमच्याविषयी",
  "about.subtitle": "2005 पासून चांगल्या कामगारांना चांगल्या नोकऱ्यांशी जोडतोय",
  "about.p1":
    "आम्ही महाराष्ट्रभरातील कारखाने, बांधकाम साईट, हॉटेल्स आणि कार्यालयांना सेवा देणारी विश्वासार्ह मनुष्यबळ एजन्सी आहोत.",
  "about.p2": "आमचे उद्दिष्ट सोपे आहे — चांगले कामगार चांगल्या ठिकाणी. जलद. योग्य. विश्वासार्ह.",
  "about.stat.workers": "कामगारांना नोकरी",
  "about.stat.companies": "भागीदार कंपन्या",
  "about.stat.years": "वर्षांचा विश्वास",

  "footer.quickLinks": "जलद दुवे",
  "footer.language": "भाषा",
  "footer.follow": "आम्हाला फॉलो करा",
  "footer.address": "123 इंडस्ट्रियल रोड, पुणे, महाराष्ट्र 411001",
  "footer.rights": "सर्व हक्क राखीव.",
  "footer.admin": "अ‍ॅडमिन लॉगिन",

  "job.title.helper": "मशीन हेल्पर",
  "job.title.electrician": "इलेक्ट्रिशियन",
  "job.title.security": "सुरक्षा रक्षक",
  "job.title.housekeeping": "हाऊसकीपिंग स्टाफ",
  "job.title.driver": "डिलिव्हरी ड्रायव्हर",
  "job.title.welder": "वेल्डर",
  "job.title.packer": "पॅकिंग कामगार",
  "job.title.loader": "लोडर / अनलोडर",

  "loc.pune": "पुणे",
  "loc.mumbai": "मुंबई",
  "loc.nashik": "नाशिक",
  "loc.aurangabad": "औरंगाबाद",

  "cat.factory": "कारखाना",
  "cat.security": "सुरक्षा",
  "cat.housekeeping": "हाऊसकीपिंग",
  "cat.driver": "ड्रायव्हर",
  "cat.skilled": "कुशल",
};

const dicts: Record<Lang, Dict> = { en, hi, mr };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (saved && dicts[saved]) setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => dicts[lang][key] ?? dicts.en[key] ?? key;

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

export const languages: { code: Lang; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "hi", label: "हिंदी", flag: "🇮🇳" },
  { code: "mr", label: "मराठी", flag: "🇮🇳" },
];
