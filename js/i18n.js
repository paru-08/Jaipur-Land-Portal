(() => {
  const KEY = "jlp_preferences_v1";
  const pairs = {
    "Home": ["Home", "होम"],
    "Buy plots": ["Buy plots", "प्लॉट खरीदें"],
    "Sell plot": ["Sell plot", "प्लॉट बेचें"],
    "Registration": ["Registration", "पंजीकरण"],
    "Login": ["Login", "लॉगिन"],
    "Logout": ["Logout", "लॉगआउट"],
    "Settings": ["Settings", "सेटिंग्स"],
    "⚙ Settings": ["⚙ Settings", "⚙ सेटिंग्स"],
    "Theme": ["Theme", "थीम"],
    "Light": ["Light", "लाइट"],
    "Dark": ["Dark", "डार्क"],
    "Language": ["Language", "भाषा"],
    "Font size": ["Font size", "फ़ॉन्ट आकार"],
    "Small (90%)": ["Small (90%)", "छोटा (90%)"],
    "Default (100%)": ["Default (100%)", "डिफ़ॉल्ट (100%)"],
    "Large (115%)": ["Large (115%)", "बड़ा (115%)"],
    "English": ["English", "अंग्रेज़ी"],
    "Hindi (हिन्दी)": ["Hindi (हिन्दी)", "हिन्दी"],
    "Plot Owner": ["Plot Owner", "प्लॉट मालिक"],
    "Sub-Registrar": ["Sub-Registrar", "उप-पंजीयक"],
    "Welcome to your land dashboard": ["Welcome to your land dashboard", "आपके भूमि डैशबोर्ड में स्वागत है"],
    "Sign in to your account": ["Sign in to your account", "अपने खाते में लॉग इन करें"],
    "Choose your account type to continue to your dashboard or selected land service.": ["Choose your account type to continue to your dashboard or selected land service.", "अपने डैशबोर्ड या चुनी हुई भूमि सेवा पर जाने के लिए खाते का प्रकार चुनें।"],
    "Login required": ["Login required", "लॉगिन आवश्यक है"],
    "Login to continue": ["Login to continue", "जारी रखने के लिए लॉग इन करें"],
    "Sign in to access your plot-specific tools and records.": ["Sign in to access your plot-specific tools and records.", "अपने प्लॉट के टूल और रिकॉर्ड देखने के लिए लॉग इन करें।"],
    "Sign in as a plot owner to continue to this service.": ["Sign in as a plot owner to continue to this service.", "इस सेवा को जारी रखने के लिए प्लॉट मालिक के रूप में लॉग इन करें।"],
    "OWNER SERVICES": ["OWNER SERVICES", "मालिक सेवाएँ"],
    "Sign in to view your plots, bookings and land services.": ["Sign in to view your plots, bookings and land services.", "अपने प्लॉट, बुकिंग और भूमि सेवाएँ देखने के लिए लॉग इन करें।"],
    "JAIPUR, RAJASTHAN": ["JAIPUR, RAJASTHAN", "जयपुर, राजस्थान"],
    "PROPERTY, WITH CLARITY": ["PROPERTY, WITH CLARITY", "संपत्ति, पूरी स्पष्टता के साथ"],
    "Explore thoughtfully presented land listings, verify ownership details and move from discovery to registration with confidence.": ["Explore thoughtfully presented land listings, verify ownership details and move from discovery to registration with confidence.", "सोच-समझकर प्रस्तुत भूमि लिस्टिंग देखें, मालिकाना विवरण सत्यापित करें और खोज से पंजीकरण तक भरोसे के साथ आगे बढ़ें।"],
    "Registered plots": ["Registered plots", "पंजीकृत प्लॉट"],
    "Plots for sale": ["Plots for sale", "बिक्री के प्लॉट"],
    "Jaipur colonies": ["Jaipur colonies", "जयपुर की कॉलोनियाँ"],
    "Total market value": ["Total market value", "कुल बाज़ार मूल्य"],
    "Browse plots for sale →": ["Browse plots for sale →", "बिक्री के प्लॉट देखें →"],
    "Registration & fees": ["Registration & fees", "पंजीकरण और शुल्क"],
    "Registered mobile number": ["Registered mobile number", "पंजीकृत मोबाइल नंबर"],
    "Demo OTP for this account:": ["Demo OTP for this account:", "इस खाते का डेमो OTP:"],
    "Send OTP": ["Send OTP", "OTP भेजें"],
    "Account row par click karke mobile aur OTP fill karein. Demo accounts only.": ["Select an account row to fill its mobile and OTP. Demo accounts only.", "मोबाइल और OTP भरने के लिए खाते की पंक्ति चुनें। केवल डेमो खाते।"],
    "Sub-Registrar ID": ["Sub-Registrar ID", "उप-पंजीयक आईडी"],
    "Password": ["Password", "पासवर्ड"],
    "Demo:": ["Demo:", "डेमो:"],
    "Our services": ["Our services", "हमारी सेवाएँ"],
    "Plot kharidne se registry tak sab kuch online.": ["Everything from plot purchase to registration, online.", "प्लॉट खरीदने से रजिस्ट्री तक, सब कुछ ऑनलाइन।"],
    "Buy a plot": ["Buy a plot", "प्लॉट खरीदें"],
    "Photos, price aur owner history ke saath listings.": ["Listings with photos, prices and ownership history.", "फ़ोटो, कीमत और मालिकाना इतिहास के साथ लिस्टिंग।"],
    "Sell your plot": ["Sell your plot", "अपना प्लॉट बेचें"],
    "Owner login karke apna plot list karo.": ["Owners can sign in to list their plot.", "मालिक लॉग इन करके अपना प्लॉट लिस्ट कर सकते हैं।"],
    "Sale-deed registration": ["Sale-deed registration", "विक्रय विलेख पंजीकरण"],
    "Documents, process aur duty calculator.": ["Documents, process and duty calculator.", "दस्तावेज़, प्रक्रिया और शुल्क कैलकुलेटर।"],
    "Verify ownership": ["Verify ownership", "मालिकाना सत्यापित करें"],
    "Plot ID ya owner ke naam se register search.": ["Search the register by plot ID or owner name.", "प्लॉट आईडी या मालिक के नाम से रजिस्टर खोजें।"],
    "Track booking": ["Track booking", "बुकिंग ट्रैक करें"],
    "Booking ID se status dekho.": ["Check status using your booking ID.", "बुकिंग आईडी से स्थिति देखें।"],
    "My plot & land tax": ["My plot & land tax", "मेरा प्लॉट और भूमि कर"],
    "Login karke apna plot, tax aur requests dekho.": ["Sign in to view your plot, tax and requests.", "अपने प्लॉट, कर और अनुरोध देखने के लिए लॉग इन करें।"],
    "Featured plots": ["Featured plots", "चुनिंदा प्लॉट"],
    "Abhi listed kuch plots.": ["A few currently listed plots.", "अभी बिक्री के लिए उपलब्ध कुछ प्लॉट।"],
    "Public plot register": ["Public plot register", "सार्वजनिक प्लॉट रजिस्टर"],
    "Koi bhi plot ID ya owner ke naam se registered owner, deed aur value dekh sakta hai.": ["Search by plot ID or owner name to view the registered owner, deed and value.", "पंजीकृत मालिक, विलेख और कीमत देखने के लिए प्लॉट आईडी या मालिक का नाम खोजें।"],
    "Search plot ID / owner / colony": ["Search plot ID / owner / colony", "प्लॉट आईडी / मालिक / कॉलोनी खोजें"],
    "How buying works": ["How buying works", "खरीद प्रक्रिया"],
    "Alag-alag angle ki photos aur price dekho.": ["View photos from different angles and compare prices.", "अलग-अलग कोणों से फ़ोटो देखें और कीमत की तुलना करें।"],
    "Documents": ["Documents", "दस्तावेज़"],
    "Aadhaar, PAN, photo, address proof do.": ["Provide Aadhaar, PAN, photo and address proof.", "आधार, पैन, फ़ोटो और पते का प्रमाण दें।"],
    "Token pay": ["Pay token", "टोकन का भुगतान"],
    "1% booking token se plot hold.": ["Hold a plot with a 1% booking token.", "1% बुकिंग टोकन देकर प्लॉट रोकें।"],
    "Registry": ["Registration", "रजिस्ट्री"],
    "Verification ke baad sale deed aur owner change.": ["After verification, register the deed and update ownership.", "सत्यापन के बाद विलेख पंजीकृत करें और मालिकाना अपडेट करें।"],
    "Kya yahan asli payment hota hai?": ["Are real payments processed here?", "क्या यहाँ असली भुगतान होता है?"],
    "Nahi, ye prototype hai. Payment, OTP aur login demo hain. Asli use ke liye backend, SMS aur payment gateway chahiye.": ["No. This is a prototype; payments, OTP and login are demos. A real service needs a backend, SMS and a payment gateway.", "नहीं। यह एक प्रोटोटाइप है; भुगतान, OTP और लॉगिन डेमो हैं। वास्तविक सेवा के लिए बैकएंड, SMS और पेमेंट गेटवे चाहिए।"],
    "Price kahan se aaya?": ["Where do the prices come from?", "कीमतें कहाँ से आती हैं?"],
    "2026 ki asking-price listings par based indicative rate hai, official DLC rate nahi.": ["Indicative rates are based on 2026 asking-price listings, not official DLC rates.", "संकेतात्मक दरें 2026 की लिस्टिंग कीमतों पर आधारित हैं, आधिकारिक DLC दरें नहीं।"],
    "Kharidne ke liye kaun se documents chahiye?": ["Which documents are needed to buy?", "खरीदने के लिए कौन से दस्तावेज़ चाहिए?"],
    "Aadhaar, PAN, passport photo, address proof; loan hai to sanction letter.": ["Aadhaar, PAN, passport photo and address proof; add a sanction letter if using a loan.", "आधार, पैन, पासपोर्ट फ़ोटो और पते का प्रमाण; ऋण होने पर स्वीकृति पत्र।"],
    "Plot beechna ho to?": ["How can I sell a plot?", "प्लॉट कैसे बेचें?"],
    "Registered owner ke mobile se OTP login karo, dashboard mein \"Sell this plot\" se list karo aur photos upload karo.": ["Sign in with the registered owner's mobile and OTP, choose “Sell this plot” in the dashboard and upload photos.", "पंजीकृत मालिक के मोबाइल और OTP से लॉग इन करें, डैशबोर्ड में “यह प्लॉट बेचें” चुनें और फ़ोटो अपलोड करें।"],
    "Explore Jaipur property with clearer listings, ownership details and land services in one place.": ["Explore Jaipur property with clear listings, ownership details and land services in one place.", "जयपुर की संपत्तियाँ, स्पष्ट लिस्टिंग, मालिकाना विवरण और भूमि सेवाएँ एक ही जगह देखें।"],
    "Services": ["Services", "सेवाएँ"],
    "Demo access": ["Demo access", "डेमो लॉगिन"],
    "All owner credentials are listed on the home page.": ["Owner demo credentials are listed on the home page.", "मालिकों के डेमो लॉगिन विवरण होम पेज पर दिए गए हैं।"],
    "Sample owners, deeds and listings. Market rates are indicative (2026 asking-price listings, Housing.com / Square Yards), not official DLC rates. Stamp duty: Rajasthan 6% men / 5% women + 20% labour cess on duty + 1% registration fee; verify on e-Panjiyan. Locations approximate; map schematic; stock plot photos are representative only, not photos of the listed plots.": ["Sample owners, deeds and listings. Market rates are indicative (2026 asking-price listings, Housing.com / Square Yards), not official DLC rates. Rajasthan stamp duty: 6% men / 5% women, plus 20% labour cess on duty and 1% registration fee; verify on e-Panjiyan. Locations are approximate; map is schematic; stock photos are representative, not photos of listed plots.", "मालिक, विलेख और लिस्टिंग नमूना हैं। बाज़ार दरें संकेतात्मक हैं (2026 की Housing.com / Square Yards लिस्टिंग), आधिकारिक DLC दरें नहीं। राजस्थान स्टाम्प शुल्क: पुरुषों के लिए 6% / महिलाओं के लिए 5%, शुल्क पर 20% श्रम उपकर और 1% पंजीकरण शुल्क; e-Panjiyan पर सत्यापित करें। स्थान अनुमानित हैं; नक्शा सांकेतिक है; स्टॉक फ़ोटो केवल उदाहरण हैं, सूचीबद्ध प्लॉट की वास्तविक तस्वीरें नहीं।"],
    "Image credits:": ["Image credits:", "फ़ोटो श्रेय:"],
    "Representative stock photo · exact plot nahi": ["Representative stock photo · exact plot nahi", "प्रतिनिधि स्टॉक फ़ोटो · यह वास्तविक प्लॉट नहीं"],
    "Owner-uploaded photo · not independently verified": ["Owner-uploaded photo · not independently verified", "मालिक द्वारा अपलोड की गई फ़ोटो · स्वतंत्र रूप से सत्यापित नहीं"],
    "All demo owner logins": ["All demo owner logins", "सभी मालिकों के डेमो लॉगिन"],
    "Registered owner": ["Registered owner", "पंजीकृत मालिक"],
    "Plot": ["Plot", "प्लॉट"],
    "Mobile": ["Mobile", "मोबाइल"],
    "Demo OTP": ["Demo OTP", "डेमो OTP"],
    "Date": ["Date", "तारीख"],
    "Deed no.": ["Deed no.", "विलेख संख्या"],
    "Seller": ["Seller", "विक्रेता"],
    "Buyer": ["Buyer", "खरीदार"],
    "Consideration": ["Consideration", "लेन-देन राशि"],
    "Duty + fee paid": ["Duty + fee paid", "भुगतान शुल्क"],
    "Plot ID": ["Plot ID", "प्लॉट आईडी"],
    "Available": ["Available", "उपलब्ध"],
    "Not for sale": ["Not for sale", "बिक्री के लिए नहीं"],
    "Booking in progress": ["Booking in progress", "बुकिंग जारी है"],
    "Area": ["Area", "क्षेत्रफल"],
    "Size": ["Size", "आकार"],
    "Facing": ["Facing", "मुख दिशा"],
    "Road": ["Road", "सड़क"],
    "Land use": ["Land use", "भूमि उपयोग"],
    "Khasra": ["Khasra", "खसरा"],
    "Title": ["Title", "स्वामित्व"],
    "Distance": ["Distance", "दूरी"],
    "Book this plot →": ["Book this plot →", "यह प्लॉट बुक करें →"],
    "Seller information": ["Seller information", "विक्रेता की जानकारी"],
    "Listed on": ["Listed on", "लिस्टिंग की तारीख"],
    "Price": ["Price", "कीमत"],
    "Possession": ["Possession", "कब्ज़ा"],
    "Contact seller / make an offer": ["Contact seller / make an offer", "विक्रेता से संपर्क / प्रस्ताव दें"],
    "Your name": ["Your name", "आपका नाम"],
    "Mobile number": ["Mobile number", "मोबाइल नंबर"],
    "Your offer (₹, optional)": ["Your offer (₹, optional)", "आपका प्रस्ताव (₹, वैकल्पिक)"],
    "Message": ["Message", "संदेश"],
    "Send enquiry": ["Send enquiry", "पूछताछ भेजें"],
    "Registration cost estimate": ["Registration cost estimate", "पंजीकरण लागत का अनुमान"],
    "Documents you will need": ["Documents you will need", "आवश्यक दस्तावेज़"],
    "Ownership & registration history": ["Ownership & registration history", "मालिकाना और पंजीकरण इतिहास"],
    "← All plots": ["← All plots", "← सभी प्लॉट"],
    "Sub-Registrar: ARAVIND / naksha@123": ["Sub-Registrar: ARAVIND / naksha@123", "उप-पंजीयक: ARAVIND / naksha@123"],
    "Jaipur, Rajasthan": ["Jaipur, Rajasthan", "जयपुर, राजस्थान"],
    "PLOTS FOR SALE · JAIPUR OUTSKIRTS": ["PLOTS FOR SALE · JAIPUR OUTSKIRTS", "बिक्री के प्लॉट · जयपुर के बाहरी क्षेत्र"],
    "Buy a plot online": ["Buy a plot online", "ऑनलाइन प्लॉट खरीदें"],
    "Har listing ke saath registered owner ka record, registration cost aur online booking.": ["Every listing includes the registered owner record, registration cost and online booking.", "हर लिस्टिंग में पंजीकृत मालिक का रिकॉर्ड, पंजीकरण लागत और ऑनलाइन बुकिंग शामिल है।"],
    "plots available": ["plots available", "प्लॉट उपलब्ध"],
    "All colonies": ["All colonies", "सभी कॉलोनियाँ"],
    "Any budget": ["Any budget", "कोई भी बजट"],
    "Price: low to high": ["Price: low to high", "कीमत: कम से ज़्यादा"],
    "Price: high to low": ["Price: high to low", "कीमत: ज़्यादा से कम"],
    "Plot number": ["Plot number", "प्लॉट नंबर"],
    "No plots available for this filter.": ["No plots available for this filter.", "इस फ़िल्टर में कोई प्लॉट उपलब्ध नहीं है।"],
    "Check your booking status": ["Check your booking status", "अपनी बुकिंग की स्थिति देखें"],
    "Check status": ["Check status", "स्थिति देखें"],
    "Buyer mobile number": ["Buyer mobile number", "खरीदार का मोबाइल नंबर"],
    "Booking ID (BK-2026-xxxxx)": ["Booking ID (BK-2026-xxxxx)", "बुकिंग आईडी (BK-2026-xxxxx)"],
    "Start as buyer": ["Start as buyer", "खरीदार के रूप में शुरू करें"],
    "Start as seller": ["Start as seller", "विक्रेता के रूप में शुरू करें"],
    "Registration process": ["Registration process", "पंजीकरण प्रक्रिया"],
    "Registration cost calculator": ["Registration cost calculator", "पंजीकरण लागत कैलकुलेटर"],
    "Buyer documents": ["Buyer documents", "खरीदार के दस्तावेज़"],
    "Seller documents": ["Seller documents", "विक्रेता के दस्तावेज़"],
    "Reset": ["Reset", "रीसेट"],
    "Submit request": ["Submit request", "अनुरोध भेजें"],
    "My requests": ["My requests", "मेरे अनुरोध"],
    "Land tax": ["Land tax", "भूमि कर"],
    "Annual tax:": ["Annual tax:", "वार्षिक कर:"],
    "Request correction / mutation": ["Request correction / mutation", "सुधार / नामांतरण का अनुरोध"],
    "Type": ["Type", "प्रकार"],
    "Details": ["Details", "विवरण"],
    "No requests yet.": ["No requests yet.", "अभी कोई अनुरोध नहीं है।"],
    "Register your property transfer": ["Register your property transfer", "संपत्ति हस्तांतरण पंजीकृत करें"],
    "1. Agree & book": ["1. Agree & book", "1. सहमति और बुकिंग"],
    "2. Document verification": ["2. Document verification", "2. दस्तावेज़ सत्यापन"],
    "3. Duty & fee": ["3. Duty & fee", "3. शुल्क और फीस"],
    "4. Deed registered": ["4. Deed registered", "4. विलेख पंजीकृत"],
    "Sale price (₹)": ["Sale price (₹)", "बिक्री कीमत (₹)"],
    "Buyer category": ["Buyer category", "खरीदार की श्रेणी"],
    "Male / joint (6%)": ["Male / joint (6%)", "पुरुष / संयुक्त (6%)"],
    "Female (5%)": ["Female (5%)", "महिला (5%)"],
    "Begin": ["Begin", "शुरू करें"],
    "Next: KYC documents →": ["Next: KYC documents →", "अगला: KYC दस्तावेज़ →"],
    "Next: Review & pay →": ["Next: Review & pay →", "अगला: समीक्षा और भुगतान →"],
    "Your details": ["Your details", "आपका विवरण"],
    "Review & pay": ["Review & pay", "समीक्षा और भुगतान"],
    "Confirmed": ["Confirmed", "पुष्टि हो गई"],
    "Buyer details": ["Buyer details", "खरीदार का विवरण"],
    "Full name (as on Aadhaar)": ["Full name (as on Aadhaar)", "पूरा नाम (आधार के अनुसार)"],
    "Email": ["Email", "ईमेल"],
    "Current address": ["Current address", "वर्तमान पता"],
    "KYC documents": ["KYC documents", "KYC दस्तावेज़"],
    "Aadhaar number (12 digits)": ["Aadhaar number (12 digits)", "आधार नंबर (12 अंक)"],
    "PAN number": ["PAN number", "पैन नंबर"],
    "Passport-size photograph": ["Passport-size photograph", "पासपोर्ट आकार की फ़ोटो"],
    "Address proof (bank statement / electricity bill)": ["Address proof (bank statement / electricity bill)", "पते का प्रमाण (बैंक स्टेटमेंट / बिजली बिल)"],
    "Review & pay booking token": ["Review & pay booking token", "बुकिंग टोकन की समीक्षा और भुगतान"],
    "Payment method (demo, no real money)": ["Payment method (demo, no real money)", "भुगतान का तरीका (डेमो, वास्तविक पैसा नहीं)"],
    "UPI": ["UPI", "UPI"],
    "Debit / credit card": ["Debit / credit card", "डेबिट / क्रेडिट कार्ड"],
    "Net banking": ["Net banking", "नेट बैंकिंग"],
    "Processing…": ["Processing…", "प्रक्रिया जारी है…"],
    "Booking confirmed": ["Booking confirmed", "बुकिंग की पुष्टि हो गई"],
    "Track this booking": ["Track this booking", "इस बुकिंग को ट्रैक करें"],
    "More plots": ["More plots", "और प्लॉट"],
    "Add a real photo of this plot": ["Add a real photo of this plot", "इस प्लॉट की असली फ़ोटो जोड़ें"],
    "Stock photos are illustrative only, not photos of this exact plot. Owner-uploaded photos are unverified and appear first.": ["Stock photos are for illustration, not photos of this exact plot. Owner-uploaded photos are unverified and shown first.", "स्टॉक फ़ोटो केवल उदाहरण हैं, इस प्लॉट की वास्तविक तस्वीरें नहीं। मालिक द्वारा अपलोड की गई फ़ोटो असत्यापित हैं और पहले दिखाई जाती हैं।"],
    "Current market value": ["Current market value", "वर्तमान बाज़ार मूल्य"],
    "per sq yd": ["per sq yd", "प्रति वर्ग गज"],
    "Paid": ["Paid", "भुगतान किया"],
    "Due": ["Due", "बकाया"],
    "Registered ownership": ["Registered ownership", "पंजीकृत मालिकाना"],
    "Purchased from": ["Purchased from", "से खरीदा"],
    "Sale consideration": ["Sale consideration", "बिक्री राशि"],
    "Labour cess (20% of duty)": ["Labour cess (20% of duty)", "श्रम उपकर (शुल्क का 20%)"],
    "Registration fee (1%)": ["Registration fee (1%)", "पंजीकरण शुल्क (1%)"],
    "Total paid at registration": ["Total paid at registration", "पंजीकरण पर कुल भुगतान"],
    "Encumbrance": ["Encumbrance", "ऋणभार"],
    "Nil (sample)": ["Nil (sample)", "शून्य (नमूना)"],
    "Market value today": ["Market value today", "आज का बाज़ार मूल्य"],
    "Rate used": ["Rate used", "प्रयुक्त दर"],
    "Bought at": ["Bought at", "खरीदा गया"],
    "Change since purchase": ["Change since purchase", "खरीद के बाद बदलाव"],
    "Rate basis": ["Rate basis", "दर का आधार"],
    "Indicative asking-price based estimate, official DLC rate alag ho sakta hai.": ["Indicative estimate based on asking prices; the official DLC rate may differ.", "यह अनुमानित मांग-मूल्य पर आधारित है; आधिकारिक DLC दर अलग हो सकती है।"],
    "Location (Jaipur outskirts)": ["Location (Jaipur outskirts)", "स्थान (जयपुर बाहरी क्षेत्र)"],
    "Plot boundary (layout plan)": ["Plot boundary (layout plan)", "प्लॉट की सीमा (लेआउट योजना)"],
    "Khasra no.": ["Khasra no.", "खसरा नंबर"],
    "RoR record": ["RoR record", "RoR रिकॉर्ड"],
    "Building": ["Building", "भवन"],
    "Yes (drone-verified)": ["Yes (drone-verified)", "हाँ (ड्रोन से सत्यापित)"],
    "Last survey": ["Last survey", "अंतिम सर्वेक्षण"],
    "Plot ki asli photo upload karo": ["Upload a real photo of your plot.", "अपने प्लॉट की असली फ़ोटो अपलोड करें।"],
    "Asking price (₹)": ["Asking price (₹)", "मांगी गई कीमत (₹)"],
    "Price type": ["Price type", "कीमत का प्रकार"],
    "Immediate": ["Immediate", "तुरंत"],
    "Within 30 days": ["Within 30 days", "30 दिनों के भीतर"],
    "After registration": ["After registration", "पंजीकरण के बाद"],
    "Description / notes for buyers": ["Description / notes for buyers", "खरीदारों के लिए विवरण / नोट"],
    "Documents you have": ["Documents you have", "आपके पास उपलब्ध दस्तावेज़"],
    "List for sale": ["List for sale", "बिक्री के लिए सूचीबद्ध करें"],
    "Ownership verified": ["Ownership verified", "मालिकाना सत्यापित"],
    "Fixed price": ["Fixed price", "निश्चित कीमत"],
    "Negotiable": ["Negotiable", "बातचीत योग्य"],
    "Clear title and ready for registration.": ["Clear title and ready for registration.", "स्वच्छ स्वामित्व, पंजीकरण के लिए तैयार।"],
    "Documents available with seller": ["Documents available with seller", "विक्रेता के पास उपलब्ध दस्तावेज़"],
    "Status:": ["Status:", "स्थिति:"],
    "Receipt:": ["Receipt:", "रसीद:"],
    "Name correction": ["Name correction", "नाम सुधार"],
    "Area / boundary correction": ["Area / boundary correction", "क्षेत्रफल / सीमा सुधार"],
    "Boundary dispute": ["Boundary dispute", "सीमा विवाद"],
    "Ownership mutation": ["Ownership mutation", "मालिकाना नामांतरण"]
  };
  const htmlPairs = {
    "hero.heading": [
      'Your next plot in <span class="hero-city">Jaipur</span>',
      '<span class="hero-city">जयपुर</span> में आपका अगला प्लॉट'
    ]
  };
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  let prefs = { theme: "light", language: "en", fontSize: "medium" };

  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (saved.theme === "dark") prefs.theme = "dark";
    if (saved.language === "hi") prefs.language = "hi";
    if (["small", "medium", "large"].includes(saved.fontSize)) prefs.fontSize = saved.fontSize;
  } catch (error) {
    console.warn("Could not load saved display preferences.", error);
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (error) {
      console.warn("Could not save display preferences.", error);
    }
  }

  function translate(source) {
    const text = source.trim();
    const countMatch = text.match(/^All demo owner logins \((\d+)\)$/);
    if (countMatch) return prefs.language === "hi" ? `सभी मालिकों के डेमो लॉगिन (${countMatch[1]})` : `All demo owner logins (${countMatch[1]})`;
    const plotsMatch = text.match(/^(\d+) plots available$/);
    if (plotsMatch) return prefs.language === "hi" ? `${plotsMatch[1]} प्लॉट उपलब्ध` : `${plotsMatch[1]} plots available`;
    const sellerMatch = text.match(/^Seller: (.+) · (Fixed price|Negotiable)$/);
    if (sellerMatch) return prefs.language === "hi" ? `विक्रेता: ${sellerMatch[1]} · ${sellerMatch[2] === "Negotiable" ? "बातचीत योग्य" : "निश्चित कीमत"}` : `Seller: ${sellerMatch[1]} · ${sellerMatch[2]}`;
    const plotSizeMatch = text.match(/^(\d+(?:\.\d+)?) sq yd · (₹[\d,]+)\/sq yd · (East|West|North|South) facing$/);
    if (plotSizeMatch) {
      const direction = { East: "पूर्व", West: "पश्चिम", North: "उत्तर", South: "दक्षिण" }[plotSizeMatch[3]];
      return prefs.language === "hi" ? `${plotSizeMatch[1]} वर्ग गज · ${plotSizeMatch[2]}/वर्ग गज · ${direction} दिशा` : `${plotSizeMatch[1]} sq yd · ${plotSizeMatch[2]}/sq yd · ${plotSizeMatch[3]} facing`;
    }
    const greetingMatch = text.match(/^Namaste, (.+)$/);
    if (greetingMatch) return prefs.language === "hi" ? `नमस्ते, ${greetingMatch[1]}` : `Hello, ${greetingMatch[1]}`;
    const ownerMatch = text.match(/^Current owner \(registered (.+)\) · Deed no\. (.+)$/);
    if (ownerMatch) return prefs.language === "hi" ? `वर्तमान मालिक (पंजीकरण ${ownerMatch[1]}) · विलेख संख्या ${ownerMatch[2]}` : `Current owner (registered ${ownerMatch[1]}) · Deed no. ${ownerMatch[2]}`;
    const dutyMatch = text.match(/^Stamp duty \((\d+)%\)$/);
    if (dutyMatch) return prefs.language === "hi" ? `स्टाम्प शुल्क (${dutyMatch[1]}%)` : `Stamp duty (${dutyMatch[1]}%)`;
    const rangeMatch = text.match(/^Range: (.+)$/);
    if (rangeMatch) return prefs.language === "hi" ? `सीमा: ${rangeMatch[1]}` : `Range: ${rangeMatch[1]}`;
    const annualTaxMatch = text.match(/^Annual tax: (.+) · Status: (.+)$/);
    if (annualTaxMatch) return prefs.language === "hi" ? `वार्षिक कर: ${annualTaxMatch[1]} · स्थिति: ${annualTaxMatch[2] === "Paid" ? "भुगतान किया" : "बकाया"}` : `Annual tax: ${annualTaxMatch[1]} · Status: ${annualTaxMatch[2]}`;
    const photoCountMatch = text.match(/^(\d+) photo\(s\) uploaded$/);
    if (photoCountMatch) return prefs.language === "hi" ? `${photoCountMatch[1]} फ़ोटो अपलोड की गईं` : `${photoCountMatch[1]} photo(s) uploaded`;
    const plotHeadingMatch = text.match(/^PLOT (P-\d+) · (.+)$/);
    if (plotHeadingMatch) return prefs.language === "hi" ? `प्लॉट ${plotHeadingMatch[1]} · ${plotHeadingMatch[2]}` : `PLOT ${plotHeadingMatch[1]} · ${plotHeadingMatch[2]}`;
    const boundaryMatch = text.match(/^Aapka plot hara hai \(40 m × 30 m\), building blue\. GNSS accuracy ±0\.05 m, record match (.+)\.$/);
    if (boundaryMatch) return prefs.language === "hi" ? `आपका प्लॉट हरे रंग में है (40 मी × 30 मी), इमारतें नीले रंग में हैं। GNSS सटीकता ±0.05 मी, रिकॉर्ड मिलान ${boundaryMatch[1]}` : `Your plot is highlighted green (40 m × 30 m), buildings are blue. GNSS accuracy ±0.05 m, record match ${boundaryMatch[1]}.`;
    const annualNoteMatch = text.match(/^Plot ki jaankari bharo, ye buyers ko listing par dikhegi\. Suggested price: (.+)$/);
    if (annualNoteMatch) return prefs.language === "hi" ? `प्लॉट की जानकारी भरें; यह खरीदारों को दिखेगी। सुझाई गई कीमत: ${annualNoteMatch[1]}` : `Enter plot details for buyers. Suggested price: ${annualNoteMatch[1]}`;
    const pair = pairs[text];
    if (pair) return pair[prefs.language === "hi" ? 1 : 0];
    return text;
  }

  function translateTextNode(node) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const source = originalText.get(node);
    if (!source.trim()) return;
    const leading = source.match(/^\s*/)[0];
    const trailing = source.match(/\s*$/)[0];
    const value = translate(source);
    const next = leading + value + trailing;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function apply(root) {
    document.documentElement.lang = prefs.language;
    document.documentElement.dataset.theme = prefs.theme;
    document.documentElement.dataset.fontSize = prefs.fontSize;
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement && !root.parentElement.closest("script,style,textarea,svg")) translateTextNode(root);
      return;
    }
    root.querySelectorAll("[data-i18n-html]").forEach(element => {
      const pair = htmlPairs[element.dataset.i18nHtml];
      if (pair) element.innerHTML = pair[prefs.language === "hi" ? 1 : 0];
    });

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && !node.parentElement.closest("script,style,textarea,svg")) translateTextNode(node);
    }

    root.querySelectorAll("[placeholder], [aria-label], [title]").forEach(element => {
      let saved = originalAttrs.get(element);
      if (!saved) {
        saved = {};
        ["placeholder", "aria-label", "title"].forEach(name => {
          if (element.hasAttribute(name)) saved[name] = element.getAttribute(name);
        });
        originalAttrs.set(element, saved);
      }
      Object.keys(saved).forEach(name => element.setAttribute(name, translate(saved[name])));
    });
  }

  window.setPortalTheme = theme => {
    prefs.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = prefs.theme;
    save();
  };

  window.setPortalFontSize = size => {
    prefs.fontSize = ["small", "medium", "large"].includes(size) ? size : "medium";
    document.documentElement.dataset.fontSize = prefs.fontSize;
    save();
  };

  window.setPortalLanguage = language => {
    prefs.language = language === "hi" ? "hi" : "en";
    save();
    apply(document.body);
  };

  const themeSelect = document.getElementById("themeSelect");
  const languageSelect = document.getElementById("languageSelect");
  const fontSizeSelect = document.getElementById("fontSizeSelect");
  if (themeSelect) themeSelect.value = prefs.theme;
  if (languageSelect) languageSelect.value = prefs.language;
  if (fontSizeSelect) fontSizeSelect.value = prefs.fontSize;
  apply(document.body);

  new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) apply(node);
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
