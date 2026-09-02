// Saisharanya RO & Cool Water - Master JavaScript Application Logic (Multi-Page Dashboard & i18n Engine)

// Persistent Cart & State Management
let cart = JSON.parse(localStorage.getItem('saisharanya_cart')) || [];

// Determine unit price based on product and quantity
function getPrice(productId, qty) {
    // Pricing rules for normal RO water (product p1)
    if (productId === 'p1') {
        if (qty < 2) {
            return 30; // 1 jar = ₹30
        } else if (qty <= 10) {
            return 20; // 2 to 10 jars = ₹20 each
        } else {
            return 15; // above 10 jars = ₹15 each
        }
    }
    // Pricing rules for insulated cool cans (product p2)
    if (productId === 'p2') {
        if (qty <= 20) {
            return 50; // regular price for up to 20 cans = ₹50 each
        } else {
            return 40; // bulk quantity above 20 cans = ₹40 each
        }
    }
    return 30; // default fallback
}

function getPriceByName(name, qty) {
    if (!name) return 30;
    if (name.includes('Normal') || name.includes('నార్మల్') || name.includes('20L') || name.includes('20 లీటర్ల')) {
        return getPrice('p1', qty);
    }
    if (name.includes('Cool') || name.includes('కూల్') || name.includes('16L') || name.includes('18L') || name.includes('Insulated') || name.includes('ఇన్సులేటెడ్')) {
        return getPrice('p2', qty);
    }
    return 30;
}

const qtyTracker = {
    p1: 1,
    p2: 1
};

let currentLang = localStorage.getItem('saisharanya_lang') || 'en';

// Save Cart Helper
function saveCart() {
    localStorage.setItem('saisharanya_cart', JSON.stringify(cart));
}

// Translation Dictionary Engine
const translations = {
    en: {
        topLoc: "Balaram Nagar, Kalwakurthy",
        topCall: "Order Line:",
        badgeRo: "10-Stage RO Purified",
        badgeCool: "Icy Chilled Water",
        badge5km: "Supply up to 1km Out of Town",
        badge1km: "Supply up to 1km Out of Town",
        navHome: "Home",
        navProducts: "Water Cans",
        navSub: "Doorstep Pass",
        navPurity: "Purity Promise",
        navEvents: "Functions",
        navGallery: "Fleet & Stock",
        navContact: "Contact",
        waBtn: "WhatsApp Order",
        heroBadge: "Kalwakurthy's Most Trusted Mineral & Cool Water Supplier",
        heroTitle: "Promise of Pure Mineral Hydration & Icy Chilled Refreshment",
        heroDesc: "Proprietor <strong>Rajashekhar (Appa)</strong> welcomes you to Saisharanya RO & Cool Water. We deliver hygienically sealed 20L Normal RO Mineral Jars and heavy-duty 18L Insulated Chilled Water Cans straight to your home, office, or function venue in Kalwakurthy town & up to 1km out of town.",
        checkBtn: "Check Delivery",
        deliveryOk: "Express Delivery Available in Kalwakurthy Town & up to 1km out of town (nominal extra delivery charges apply)!",
        orderCta: "Order Water Cans Now",
        subCta: "Monthly Subscription",
        heroCardBadge: "Direct Supply for Functions & Events",
        gTitle: "SAISHARANYA WATER PLANT",
        gSub: "Balaram Nagar, Kalwakurthy",
        proprietorLabel: "Proprietor",
        proprietorName: "Rajashekhar (Appa)",
        m1Title: "10-Stage RO Purified",
        m1Desc: "Strict TDS control & UV micro-sterilization",
        m2Title: "Insulated Cool Cans",
        m2Desc: "Heavy-duty 18L cans stay cold for 24 hrs",
        m3Title: "Swift Doorstep Supply",
        m3Desc: "Town delivery & up to 1km out of town with extra charges",
        m4Title: "Function Bulk Orders",
        m4Desc: "Specialized bulk supply for weddings & functions",
        prodSub: "OUR PRODUCT CATALOG",
        prodTitle: "Hygienic RO Water & Insulated Chilled Cans",
        prodDesc: "Choose from our premium 20 Litre normal RO jars or heavy-duty insulated chilled water cans for long-lasting freshness.",
        returnNoticeBanner: "* Important Notice: Normal water bottles will be taken back after pouring. Cool cans must be returned after use within 1 day.",
        p1ReturnNotice: "* Bottles will be taken back immediately after pouring the water",
        p2ReturnNotice: "* Cool cans must be returned after use within 1 day",
        tierTitle: "Volume Discounts:",
        p1Tag: "Normal Temperature RO",
        p1Name: "20 Litre Normal RO Mineral Water Jar",
        p1Desc: "Pure, mineral-rich drinking water processed via multi-stage RO purification. Ideal for daily drinking at homes & offices.",
        p1F1: "Hygienically Sealed Blue Jar",
        p1F2: "Balanced Mineral & TDS Levels",
        p1F3: "Standard Dispenser Compatible",
        p1T1: "₹30 each for quantity 1",
        p1T2: "₹20 each for quantities 2–10",
        p1T3: "₹15 each for quantities above 10 (Bulk Discount)",
        perJar: "/ per jar",
        perCan: "/ per can",
        addBtn: "Add to Order",
        p2Tag: "Chilled Cool Can",
        p2Name: "18 Litre Insulated Cool Water Can",
        p2Desc: "Heavy-duty double-wall insulated container packed with crisp chilled RO water and built-in sturdy dispenser tap.",
        p2F1: "High Insulation (Stays Cold 24 Hrs)",
        p2F2: "Built-in Leakproof Tap",
        p2F3: "Easy Carry Sturdy Handle",
        p2T1: "₹50 each for regular orders (up to 20 cans)",
        p2T2: "₹40 each for bulk quantities (above 20 cans)",
        subBadge: "DOORSTEP SUBSCRIPTION PLANNER",
        subTitle: "Never Run Out of Pure Water. Save Big with Monthly Passes!",
        subDesc: "Select your daily requirement to calculate your monthly jar pass. Enjoy guaranteed morning doorstep delivery with zero delivery charges in town.",
        calcPeople: "Number of People (Family / Staff):",
        peopleLabel: "People",
        calcType: "Preferred Water Type:",
        resNeed: "Est. Monthly Need:",
        resCost: "Monthly Plan Cost:",
        resSavePrefix: "You Save",
        resSaveSuffix: "per month!",
        subWaBtn: "Subscribe This Plan on WhatsApp",
        fleetTitle: "Prompt Doorstep Logistics",
        fleetDesc: "Our dedicated delivery fleet ensures your daily hydration reaches your gate every morning consistently.",
        puritySub: "OUR PURITY COMMITMENT",
        purityTitle: "10-Stage Advanced RO Purification Process",
        purityDesc: "Every drop of Saisharanya water undergoes rigorous multi-stage filtration to guarantee safety, purity, and essential mineral balance.",
        st1Title: "Raw Water Sourcing",
        st1Desc: "High quality sweet groundwater extracted and double-checked for initial purity.",
        st2Title: "Sediment Filter",
        st2Desc: "Removes physical particles, dust, and micro-turbidity completely.",
        st3Title: "Activated Carbon",
        st3Desc: "Absorbs organic compounds, chlorine, bad odor, and enhances natural taste.",
        st4Title: "High-Pressure RO",
        st4Desc: "Micro-filtration eliminating heavy metals & dissolved solids effectively.",
        st5Title: "UV Sterilization",
        st5Desc: "Ultraviolet rays destroy bacteria and micro-organisms for bio-safety.",
        st6Title: "Essential Minerals",
        st6Desc: "Enriched with vital minerals like Calcium & Magnesium for daily health.",
        eventBadge: "WEDDINGS & FUNCTIONS SPECIALIST",
        eventTitle: "Specialized Bulk Supply for Functions & Events",
        eventDesc: "We specialize in bulk chilled & normal RO water supply for Marriage Halls, Receptions, Housewarming, Birthday Parties, and Corporate Gatherings across Kalwakurthy town & up to 1km radius.",
        evP1: "Guaranteed Icy Chilled Water Cans throughout the event duration.",
        evP2: "On-time venue delivery with extra backup cans available on site.",
        evP3: "Special discounted wholesale rates for bulk function orders.",
        evCallBtn: "Call Rajashekhar (Appa): 9490103736",
        evWaBtn: "Book Function Supply on WhatsApp",
        galSub: "REAL BUSINESS INFRASTRUCTURE",
        galTitle: "Our Plant, Stock & Delivery Fleet",
        galDesc: "Take a look at our professional infrastructure, insulated cool water stock, and delivery vehicles ready to serve you.",
        gCap1: "Official Business Banner & Visiting Card",
        gCap2: "Hygienic Warehouse Stock of 18L Cool Cans",
        gCap3: "Tata Ace Delivery Truck Loaded for Supply",
        gCap4: "Outdoor Stacking & Auto Delivery Fleet",
        footAbout: "Providing 100% purified mineral RO drinking water and icy chilled insulated water cans for households, commercial shops, offices, and auspicious events in Kalwakurthy town & up to 1km out of town with nominal charges.",
        footBrandTag: "Saisharanya RO & Cool Water - Balaram Nagar, Kalwakurthy",
        footLinksTitle: "Quick Links",
        footContactTitle: "Contact & Business Details",
        proprietorFull: "Rajashekhar (Appa)",
        footPhoneLabel: "Phone & WhatsApp Orders",
        footLocLabel: "Location Address",
        footLocVal: "Balaram Nagar, Kalwakurthy, Telangana 509324 (Supply up to 1km radius)",
        footHoursLabel: "Working Hours",
        footHoursVal: "Monday - Sunday: 6:00 AM - 9:00 PM",
        footPureTag: "100% Pure RO Mineral Water",
        cartTitle: "Your Water Order Summary",
        cartEmpty: "Your basket is empty. Please add water cans from the catalog!",
        cartTotalLabel: "Total Amount:",
        cartCheckoutBtn: "Confirm Order on WhatsApp (+91 9490103736)"
    },
    te: {
        topLoc: "బాలరాంనగర్, కల్వకుర్తి",
        topCall: "ఆర్డర్లకై సంప్రదించండి:",
        badgeRo: "10-స్టేజ్ RO ప్యూరిఫైడ్",
        badgeCool: "ఐస్ కూల్ వాటర్",
        badge5km: "టౌన్ బయట 1km వరకు సప్లై",
        badge1km: "టౌన్ బయట 1km వరకు సప్లై",
        navHome: "హోమ్",
        navProducts: "వాటర్ క్యాన్లు",
        navSub: "మంత్లీ సబ్‌స్క్రిప్షన్",
        navPurity: "ప్యూరిటీ గ్యారంటీ",
        navEvents: "ఫంక్షన్ ఆర్డర్లు",
        navGallery: "మన ఫ్లీట్ & స్టాక్",
        navContact: "కాంటాక్ట్",
        waBtn: "వాట్సాప్ ఆర్డర్",
        heroBadge: "కల్వకుర్తిలో అత్యంత విశ్వసనీయ మినరల్ & కూల్ వాటర్ సప్లైయర్",
        heroTitle: "100% స్వచ్ఛమైన మినరల్ & ఐస్ కూల్ వాటర్ సప్లై",
        heroDesc: "ప్రొప్రైటర్ <strong>రాజశేఖర్ (అప్ప)</strong> గారి సాయి శరణ్య వాటర్ ప్లాంట్‌కు స్వాగతం. కల్వకుర్తి టౌన్ మరియు టౌన్ బయట 1km పరిధి వరకు మీ ఇల్లు, ఆఫీసు లేదా శుభకార్యములకు 20L RO మినరల్ వాటర్ మరియు 18L కూల్ వాటర్ క్యాన్లు సప్లై చేయబడును.",
        checkBtn: "డెలివరీ చెక్",
        deliveryOk: "కల్వకుర్తి టౌన్ మరియు టౌన్ బయట 1km పరిధి వరకు డోర్‌స్టెప్ డెలివరీ లభించును (స్వల్ప ఎక్స్‌ట్రా ఛార్జీలు వర్తించును)!",
        orderCta: "ఇప్పుడే ఆర్డర్ చేయండి",
        subCta: "నెలవారీ సబ్‌స్క్రిప్షన్",
        heroCardBadge: "శుభకార్యములకు ఆర్డర్లపై సప్లై చేయబడును",
        gTitle: "సాయి శరణ్య వాటర్ ప్లాంట్",
        gSub: "బాలరాంనగర్, కల్వకుర్తి",
        proprietorLabel: "ప్రొప్రైటర్",
        proprietorName: "రాజశేఖర్ (అప్ప)",
        m1Title: "10-స్టేజ్ RO ప్యూరిఫికేషన్",
        m1Desc: "సరైన TDS కంట్రోల్ & UV స్టెరిలైజేషన్",
        m2Title: "ఇన్సులేటెడ్ కూల్ క్యాన్లు",
        m2Desc: "18L క్యాన్లలో వాటర్ 24 గంటలు చల్లగా ఉంటుంది",
        m3Title: "వేగవంతమైన డోర్‌స్టెప్ సప్లై",
        m3Desc: "టౌన్ మరియు 1km పరిధి బయట వరకు ఎక్స్‌ట్రా ఛార్జీలతో సప్లై",
        m4Title: "శుభకార్యములకు బల్క్ ఆర్డర్లు",
        m4Desc: "వివాహాలు మరియు పండుగలకు స్పెషల్ సప్లై",
        prodSub: "మా ప్రొడక్ట్ క్యాటలాగ్",
        prodTitle: "హైజీనిక్ RO వాటర్ & కూల్ వాటర్ క్యాన్లు",
        prodDesc: "మీ అవసరానికి తగినట్లుగా 20 లీటర్ల నార్మల్ RO జార్లు లేదా 18L ఇన్సులేటెడ్ కూల్ వాటర్ క్యాన్లను ఎంచుకోండి.",
        returnNoticeBanner: "* ముఖ్య గమనిక: నార్మల్ వాటర్ బాటిళ్లు నీరు పోసుకున్న వెంటనే ఇవ్వవలెను, కూల్ క్యాన్లు ఉపయోగించిన 1 రోజు లోపు తిరిగి ఇవ్వవలెను.",
        p1ReturnNotice: "* నార్మల్ వాటర్ బాటిళ్లు నీరు పోసుకున్న వెంటనే తిరిగి తీసుకోబడును",
        p2ReturnNotice: "* ఉపయోగించిన 1 రోజు లోపు కూల్ క్యాన్లను తిరిగి ఇవ్వవలెను",
        tierTitle: "డిస్కౌంట్ ధరల వివరాలు:",
        p1Tag: "నార్మల్ టెంపరేచర్ RO",
        p1Name: "20 లీటర్ల నార్మల్ RO మినరల్ వాటర్ జార్",
        p1Desc: "ఇల్లు మరియు ఆఫీసులలో రోజువారీ తాగునీటికి అనువైన 100% స్వచ్ఛమైన మినరల్ వాటర్.",
        p1F1: "హైజీనిక్ సీల్డ్ బ్లూ జార్",
        p1F2: "సమతుల్య మినరల్స్ & సరైన TDS లెవెల్స్",
        p1F3: "అన్ని డిస్పెన్సర్లకు అనుకూలం",
        p1T1: "1 జార్ ఆర్డర్‌కు ₹30 ఒక్కోదానికి",
        p1T2: "2 నుండి 10 జార్లకు ₹20 ఒక్కోదానికి",
        p1T3: "10 జార్ల కంటే ఎక్కువైతే ₹15 ఒక్కోదానికి (బల్క్ డిస్కౌంట్)",
        perJar: "/ జార్‌కు",
        perCan: "/ క్యాన్‌కు",
        addBtn: "ఆర్డర్‌కు జోడించు",
        p2Tag: "ఐస్ కూల్ క్యాన్",
        p2Name: "18 లీటర్ల ఇన్సులేటెడ్ కూల్ వాటర్ క్యాన్",
        p2Desc: "24 గంటల పాటు వాటర్ ఐస్ కూల్‌గా ఉంచే డబుల్ వాల్ ఇన్సులేటెడ్ క్యాన్ విత్ బిల్ట్-ఇన్ ట్యాప్.",
        p2F1: "24 గంటలు చల్లగా ఉంచే ఇన్సులేషన్",
        p2F2: "లీక్‌ప్రూఫ్ క్వాలిటీ ట్యాప్",
        p2F3: "సులభంగా తీసుకెళ్లే దృఢమైన హ్యాండిల్",
        p2T1: "20 క్యాన్ల వరకు సాధారణ ఆర్డర్లకు ₹50 ఒక్కో క్యాన్‌కు",
        p2T2: "20 క్యాన్ల కంటే ఎక్కువ బల్క్ ఆర్డర్లకు ₹40 మాత్రమే",
        subBadge: "డోర్‌స్టెప్ సబ్‌స్క్రిప్షన్ ప్లానర్",
        subTitle: "మంత్లీ వాటర్ పాస్ - డిస్కౌంట్‌తో భారీగా ఆదా చేసుకోండి!",
        subDesc: "మీ రోజువారీ అవసరాన్ని ఎంచుకుని మంత్లీ ప్లాన్ లెక్కించండి. ఎలాంటి డెలివరీ ఛార్జీలు లేకుండా ఉదయాన్నే డోర్‌స్టెప్ డెలివరీ పొందండి.",
        calcPeople: "వ్యక్తుల సంఖ్య (కుటుంబం / సిబ్బంది):",
        peopleLabel: "మంది",
        calcType: "నీటి రకం ఎంచుకోండి:",
        resNeed: "అంచనా నెలవారీ అవసరం:",
        resCost: "నెలవారీ ప్లాన్ ధర:",
        resSavePrefix: "మీ ఆదా",
        resSaveSuffix: "ప్రతి నెల!",
        subWaBtn: "వాట్సాప్‌లో ప్లాన్ సబ్‌స్క్రైబ్ చేయండి",
        fleetTitle: "ఖచ్చితమైన డోర్‌స్టెప్ డెలివరీ",
        fleetDesc: "మా సొంత డెలివరీ వాహనాల ద్వారా ప్రతిరోజూ ఉదయమే మీ ఇంటి వద్దకు నీరు అందించబడును.",
        puritySub: "మా ప్యూరిటీ గ్యారంటీ",
        purityTitle: "10-స్టేజ్ అడ్వాన్స్‌డ్ RO ప్యూరిఫికేషన్ విధానం",
        purityDesc: "సాయి శరణ్య వాటర్ ప్రతి బొట్టు 10 దశల శుద్ధీకరణ ప్రక్రియ గుండా వెళ్ళి అత్యంత స్వచ్ఛంగా మారుతుంది.",
        st1Title: "స్వచ్ఛమైన భూగర్భ జలాలు",
        st1Desc: "నాణ్యమైన భూగర్భ జలాలను సేకరించి ప్రాథమిక తనిఖీ నిర్వహించడం.",
        st2Title: "సెడిమెంట్ ఫిల్టర్",
        st2Desc: "నీటిలోని చిన్నపాటి ధూళి కణాలను పూర్తిగా తొలగించడం.",
        st3Title: "యాక్టివేటెడ్ కార్బన్",
        st3Desc: "చెడు వాసన మరియు రసాయనాలను తొలగించి సహజమైన రుచిని అందించడం.",
        st4Title: "హై-ప్రెషర్ RO మెంబ్రేన్",
        st4Desc: "భారీ లోహాలు మరియు హానికరమైన లవణాలను వడపోయడం.",
        st5Title: "UV స్టెరిలైజేషన్",
        st5Desc: "అల్ట్రావైయొలెట్ కిరణాల ద్వారా బ్యాక్టీరియా మరియు వైరస్‌లను నాశనం చేయడం.",
        st6Title: "ఎసెన్షియల్ మినరల్స్",
        st6Desc: "శరీరానికి అవసరమైన క్యాల్షియం, మెగ్నీషియం వంటి ఖనిజాలను అందించడం.",
        eventBadge: "వివాహాలు & శుభకార్యముల స్పెషలిస్ట్",
        eventTitle: "అన్ని రకాల శుభకార్యములకు ఆర్డర్లపై సప్లై చేయబడును",
        eventDesc: "కల్వకుర్తి మరియు 1km పరిధి ప్రాంతాలలో వివాహాలు, గృహప్రవేశాలు, బర్త్‌డే పార్టీలు మరియు అన్ని రకాల శుభకార్యములకు స్పెషల్ బల్క్ కూల్ వాటర్ సప్లై.",
        evP1: "ఫంక్షన్ ముగిసే వరకు వాటర్ ఐస్ కూల్‌గా ఉండేలా గ్యారంటీ.",
        evP2: "సమయానికి డెలివరీ మరియు స్పాట్‌లో ఎక్స్‌ట్రా బ్యాకప్ క్యాన్లు లభించును.",
        evP3: "ఫంక్షన్ ఆర్డర్లకు హోల్‌సేల్ డిస్కౌంట్ ధరలు.",
        evCallBtn: "కాల్ చేయండి రాజశేఖర్ (అప్ప): 9490103736",
        evWaBtn: "వాట్సాప్‌లో ఫంక్షన్ సప్లై బుక్ చేయండి",
        galSub: "మా ప్లాంట్ & ఇన్ఫ్రాస్ట్రక్చర్",
        galTitle: "వాటర్ ప్లాంట్, క్యాన్ల స్టాక్ & డెలివరీ వాహనాలు",
        galDesc: "మీకు సేవ చేయడానికి సిద్ధంగా ఉన్న మా ఆధునిక ప్లాంట్, కూల్ క్యాన్ల స్టాక్ మరియు డెలివరీ వాహనాలు.",
        gCap1: "సాయి శరణ్య వాటర్ విజిటింగ్ కార్డ్ & బ్యానర్",
        gCap2: "పరిశుభ్రమైన 18L కూల్ క్యాన్ల భారీ స్టాక్",
        gCap3: "డెలివరీకి సిద్ధంగా ఉన్న టాటా ఏస్ వాహనం",
        gCap4: "ఆటో మరియు ఆటో రిక్షా డెలివరీ వాహనాలు",
        footAbout: "కల్వకుర్తి టౌన్ మరియు టౌన్ బయట 1km పరిధి వరకు ఇళ్ళు, దుకాణాలు, ఆఫీసులు మరియు శుభకార్యములకు 100% స్వచ్ఛమైన RO మినరల్ వాటర్ మరియు ఐస్ కూల్ వాటర్ క్యాన్లు సప్లై చేయబడును.",
        footBrandTag: "సాయి శరణ్య కూల్ వాటర్ - బాలరాంనగర్, కల్వకుర్తి",
        footLinksTitle: "త్వరిత లింకులు",
        footContactTitle: "చిరునామా & వివరాలు",
        proprietorFull: "రాజశేఖర్ (అప్ప)",
        footPhoneLabel: "ఫోన్ & వాట్సాప్ ఆర్డర్లు",
        footLocLabel: "ప్లాంట్ చిరునామా",
        footLocVal: "బాలరాంనగర్, కల్వకుర్తి, తెలంగాణ 509324 (1km పరిధి వరకు సప్లై)",
        footHoursLabel: "పనిచేయు వేళలు",
        footHoursVal: "సోమవారం - ఆదివారం: ఉదయం 6:00 నుండి రాత్రి 9:00 వరకు",
        footPureTag: "100% ప్యూర్ RO మినరల్ వాటర్",
        cartTitle: "మీ ఆర్డర్ వివరాలు",
        cartEmpty: "మీ బాస్కెట్ ఖాళీగా ఉంది. క్యాట్ లాగ్ నుండి వాటర్ క్యాన్లను ఎంచుకోండి!",
        cartTotalLabel: "మొత్తం చెల్లించాల్సినది:",
        cartCheckoutBtn: "వాట్సాప్‌లో ఆర్డర్ కన్ఫర్మ్ చేయండి (+91 9490103736)"
    }
};

// Switch Language Function
function switchLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('saisharanya_lang', lang);
    document.body.setAttribute('data-lang', lang);

    // Toggle active buttons
    const enBtn = document.getElementById('langEnBtn');
    const teBtn = document.getElementById('langTeBtn');
    if (enBtn && teBtn) {
        if (lang === 'en') {
            enBtn.classList.add('active');
            teBtn.classList.remove('active');
        } else {
            teBtn.classList.add('active');
            enBtn.classList.remove('active');
        }
    }

    // Translate all elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key] !== undefined) {
            el.innerHTML = translations[lang][key];
        }
    });

    initDynamicPrices();
    calculateSubscription();
    renderCart();
}

// Initialize DOM Events
document.addEventListener('DOMContentLoaded', () => {
    switchLanguage(currentLang);
    initDynamicPrices();

    const checkBtn = document.getElementById('checkDeliveryBtn');
    if (checkBtn) {
        checkBtn.addEventListener('click', handlePincodeCheck);
    }

    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartModal = document.getElementById('cartModal');

    if (cartToggleBtn && cartModal) {
        cartToggleBtn.addEventListener('click', () => cartModal.classList.add('active'));
    }
    if (closeCartBtn && cartModal) {
        closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
    }

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
            // Toggle hamburger icon to X
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });
    }

    renderCart();
    calculateSubscription();
});

// Quantity Selector Handler
function updateQty(productId, delta) {
    if (qtyTracker[productId] !== undefined) {
        qtyTracker[productId] = Math.max(1, qtyTracker[productId] + delta);
        const qtyEl = document.getElementById(`qty-${productId}`);
        if (qtyEl) {
            qtyEl.textContent = qtyTracker[productId];
            // Update displayed price based on quantity
            const priceEl = document.getElementById(`price-${productId}`);
            const dynamicSpan = document.getElementById(`price-${productId}-display`);
            if (priceEl) {
                const priceVal = getPrice(productId, qtyTracker[productId]);
                const displayVal = priceVal !== null ? priceVal : '';
                priceEl.textContent = displayVal;
                if (dynamicSpan) {
                    dynamicSpan.textContent = displayVal;
                }
            }
        }
    }
}

// Add to Order Basket
function addToCart(productName, price, productId) {
    const qty = qtyTracker[productId] || 1;
    // Determine unit price using dynamic pricing rules if applicable
    const dynamicPrice = getPrice(productId, qty);
    console.log('Add to cart:', productName, 'qty', qty, 'dynamicPrice', dynamicPrice, 'base price', price);
    const unitPrice = dynamicPrice !== null ? dynamicPrice : price;
    
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.qty += qty;
        // Update price based on total quantity after addition
        const totalQty = existingItem.qty;
        console.log('Existing item', productName, 'new total qty', totalQty);
        const newDynamicPrice = getPrice(productId, totalQty);
        if (newDynamicPrice !== null) {
            console.log('Updated price for', productName, 'to', existingItem.price);
        }
    } else {
        cart.push({
            name: productName,
            price: unitPrice,
            qty: qty
        });
    }

    saveCart();

    qtyTracker[productId] = 1;
    const qtyEl = document.getElementById(`qty-${productId}`);
    if (qtyEl) qtyEl.textContent = 1;

    renderCart();
    
    const cartModal = document.getElementById('cartModal');
    if (cartModal) cartModal.classList.add('active');
}

function initDynamicPrices() {
    // Initialize dynamic price displays for each product based on default qty (1)
    Object.keys(qtyTracker).forEach(productId => {
        const price = getPrice(productId, qtyTracker[productId]);
        const priceSpan = document.getElementById(`price-${productId}-display`);
        const priceEl = document.getElementById(`price-${productId}`);
        if (price !== null) {
            if (priceSpan) priceSpan.textContent = price;
            if (priceEl) priceEl.textContent = price;
        }
    });
}

    const cartCountEl = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalAmount = document.getElementById('cartTotalAmount');

    function renderCart() {

    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        const emptyMsg = translations[currentLang]?.cartEmpty || 'Your basket is empty. Add water cans from our catalog!';
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg" style="text-align:center; color:#64748b; padding:20px;">${emptyMsg}</p>`;
        cartFooter.style.display = 'none';
        cartCountEl.textContent = 0;
        return;
    }

    cartItemsContainer.innerHTML = '';
    cart.forEach((item, index) => {
        // Dynamically recalculate unit price based on accumulated quantity
        item.price = getPriceByName(item.name, item.qty);
        totalItems += item.qty;
        const itemTotal = item.price * item.qty;
        totalPrice += itemTotal;

        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <div>
                <strong style="display:block; font-size:0.95rem;">${item.name}</strong>
                <small style="color:#64748b;">₹${item.price} × ${item.qty}</small>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <strong style="color:#028090;">₹${itemTotal}</strong>
                <button onclick="removeFromCart(${index})" style="background:none; color:#ef4444; font-size:1.1rem;" aria-label="Remove"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });

    cartCountEl.textContent = totalItems;
    cartTotalAmount.textContent = `₹${totalPrice}`;
    cartFooter.style.display = 'block';
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

// Pincode Checker Logic
function handlePincodeCheck() {
    const inputEl = document.getElementById('pincodeInput');
    if (!inputEl) return;
    const input = inputEl.value.trim().toLowerCase();
    const statusEl = document.getElementById('deliveryStatus');
    if (!statusEl) return;
    
    if (!input) {
        statusEl.className = 'delivery-status-msg';
        statusEl.style.color = '#ef4444';
        statusEl.innerHTML = currentLang === 'te' ? '<i class="fa-solid fa-circle-exclamation"></i> దయచేసి మీ ప్రాంతం లేదా పిన్‌కోడ్ ఎంటర్ చేయండి!' : '<i class="fa-solid fa-circle-exclamation"></i> Please enter your area or pincode!';
        statusEl.style.display = 'block';
        return;
    }

    // Kalwakurthy service area check (town & 1km radius)
    statusEl.className = 'delivery-status-msg';
    if (input.includes('kalwakurthy') || input.includes('balaram') || input.includes('509324') || input.includes('town') || input.includes('station')) {
        statusEl.innerHTML = currentLang === 'te' ?
            '<i class="fa-solid fa-circle-check"></i> కల్వకుర్తి టౌన్ వ్యాప్తంగా ఉచిత డోర్‌స్టెప్ డెలివరీ లభించును!' :
            '<i class="fa-solid fa-circle-check"></i> Express Doorstep Supply Available in Kalwakurthy Town!';
        statusEl.style.color = '#28a745';
    } else {
        statusEl.innerHTML = currentLang === 'te' ?
            '<i class="fa-solid fa-circle-xmark"></i> మా సేవలు కల్వకుర్తి టౌన్ మరియు సమీప 1km పరిధిలో మాత్రమే లభ్యపడతాయి.' :
            '<i class="fa-solid fa-circle-xmark"></i> Delivery is available only in Kalwakurthy town and its 1km radius.';
        statusEl.style.color = '#ef4444';
    }
    statusEl.style.display = 'block';
}

// Subscription Calculator Logic
function calculateSubscription() {
    const peopleInput = document.getElementById('peopleCount');
    if (!peopleInput) return;
    const peopleCount = parseInt(peopleInput.value, 10);
    const peopleValEl = document.getElementById('peopleVal');
    if (peopleValEl) peopleValEl.textContent = peopleCount;

    const waterTypeEl = document.querySelector('input[name="waterType"]:checked');
    const waterType = waterTypeEl ? waterTypeEl.value : 'normal';

    let jarsMonthly = Math.ceil(peopleCount * 3); 
    if (jarsMonthly < 4) jarsMonthly = 4;

    const basePricePerJar = waterType === 'normal' ? 15 : 40;
    const grossTotal = jarsMonthly * basePricePerJar;
    const discount = Math.round(grossTotal * 0.15);
    const finalTotal = grossTotal - discount;

    const jarsLabel = currentLang === 'te' ? 'జార్లు / నెలకు' : 'Jars / Month';
    const jMonthlyEl = document.getElementById('jarsPerMonth');
    const oldSubEl = document.getElementById('oldSubPrice');
    const finalSubEl = document.getElementById('finalSubPrice');
    const discValEl = document.getElementById('discountVal');

    if (jMonthlyEl) jMonthlyEl.textContent = `${jarsMonthly} ${jarsLabel}`;
    if (oldSubEl) oldSubEl.textContent = `₹${grossTotal}`;
    if (finalSubEl) finalSubEl.textContent = `₹${finalTotal}`;
    if (discValEl) discValEl.textContent = `₹${discount}`;
}

// Order Subscription Via WhatsApp
function orderSubscription() {
    const peopleEl = document.getElementById('peopleVal');
    const people = peopleEl ? peopleEl.textContent : '5';
    const waterTypeEl = document.querySelector('input[name="waterType"]:checked');
    const waterType = waterTypeEl && waterTypeEl.value === 'normal' ? '20L Normal RO Water Jars' : '18L Insulated Cool Water Cans';
    const jarsEl = document.getElementById('jarsPerMonth');
    const jars = jarsEl ? jarsEl.textContent : '';
    const priceEl = document.getElementById('finalSubPrice');
    const price = priceEl ? priceEl.textContent : '';

    const msg = `Hello Saisharanya RO & Cool Water (Rajashekhar Garu),\nI want to subscribe to a Monthly Doorstep Water Pass:\n\n- Family/Staff Size: ${people} People\n- Preferred Water: ${waterType}\n- Estimated Need: ${jars}\n- Discounted Monthly Price: ${price}\n\nPlease contact me for delivery address setup!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/919490103736?text=${encoded}`, '_blank');
}

// Checkout Basket via WhatsApp
function checkoutWhatsApp() {
    const nameInput = document.getElementById('custName');
    const addrInput = document.getElementById('custAddress');
    const phoneInput = document.getElementById('custPhone');
    if (!nameInput || !addrInput || !phoneInput) return;

    const name = nameInput.value.trim();
    const address = addrInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !address || !phone) {
        alert(currentLang === 'te' ? 'దయచేసి మీ పేరు, డెలివరీ అడ్రస్ మరియు ఫోన్ నంబర్ ఎంటర్ చేయండి!' : 'Please enter your Name, Delivery Address, and Phone Number!');
        return;
    }

    if (cart.length === 0) return;

    let orderDetails = `*NEW WATER ORDER - SAISHARANYA RO & COOL WATER*\n`;
    orderDetails += `*Customer Name:* ${name}\n`;
    orderDetails += `*Phone Number:* ${phone}\n`;
    orderDetails += `*Delivery Address:* ${address}\n\n`;
    orderDetails += `*ORDER ITEMS:*\n`;

    let total = 0;
    cart.forEach((item, i) => {
        const itemPrice = getPriceByName(item.name, item.qty);
        const itemSub = itemPrice * item.qty;
        total += itemSub;
        orderDetails += `${i + 1}. ${item.name} × ${item.qty} = ₹${itemSub} (₹${itemPrice}/can)\n`;
    });

    orderDetails += `\n*TOTAL AMOUNT:* ₹${total}\n`;
    orderDetails += `*Note: Normal bottles taken after pouring; Cool cans returned within 1 day.*\n`;
    orderDetails += `\nPlease confirm and deliver at the earliest!`;

    const encoded = encodeURIComponent(orderDetails);
    window.open(`https://wa.me/919490103736?text=${encoded}`, '_blank');
}
