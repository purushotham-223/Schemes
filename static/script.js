// Local UI Translation Dictionary
const uiTranslations = {
    English: {
        "txt-app-title": "GovScheme Finder",
        "txt-app-subtitle": "AI-Powered Eligibility & Directory",
        "txt-nav-all": "All Schemes in India",
        "txt-nav-find": "Find My Schemes",
        "txt-nav-received": "Already Received Schemes",
        "title-all-schemes": "Government Schemes Directory",
        "desc-all-schemes": "Browse and filter official national schemes currently active across India.",
        "scheme-search-placeholder": "Search schemes by name, benefits, or category...",
        "title-eligibility-form": "Check Eligibility",
        "desc-eligibility-form": "Fill in your profile or use voice input to discover matching AI recommendations.",
        "lbl-name": "Full Name",
        "lbl-age": "Age (Years)",
        "lbl-gender": "Gender",
        "lbl-state": "State / UT",
        "lbl-occupation": "Occupation",
        "lbl-income": "Annual Family Income (₹)",
        "txt-btn-find": "Find My Schemes",
        "txt-ready-ai": "AI Advisor Ready",
        "txt-ready-ai-desc": "Submit your profile to allow Llama-3.3 AI to evaluate matching criteria, eligibility scores, and custom benefit structures.",
        "txt-analyzing": "Analyzing Eligibility...",
        "txt-analyzing-desc": "Scanning state policies, national central schemes, and calculating matching metrics using Groq AI.",
        "txt-matches-found": "Eligible Schemes Found",
        "txt-matched-for": "Matched for citizen profile",
        "txt-download-pdf": "Download PDF",
        "title-received-schemes": "My Received Schemes Tracker",
        "desc-received-schemes": "Keep a digital record of the benefits you have already obtained from the government.",
        "title-add-received": "Record a Scheme Benefit",
        "lbl-rec-name": "Scheme Name",
        "lbl-rec-date": "Date Received",
        "lbl-rec-amount": "Benefit details (e.g. ₹2000, Free Stove)",
        "lbl-rec-notes": "Remarks / Notes",
        "txt-btn-add-received": "Add to Records",
        "title-received-list": "Benefit Receipt History",
        "th-scheme": "Scheme",
        "th-date": "Date",
        "th-benefit": "Benefit Details",
        "th-notes": "Notes",
        "msg-no-records": "No schemes recorded yet. Add your benefits using the form on the left.",
        "txt-official-portals": "Official Indian Government Portals",
        "txt-footer-disclaimer": "&copy; 2026 GovScheme Finder. Built with Groq Llama-3.3 for educational portfolios. Always double-check eligibility with official portals.",
        "txt-voice-listening": "Listening...",
        "txt-voice-speak": "Speak clearly into your microphone now.",
        "txt-chat-bot-title": "Scheme Sahayak (AI)",
        "txt-chat-bot-status": "Online",
        "txt-chat-welcome": "Namaste! I am your AI Scheme assistant (Sahayak). You can ask me any questions about Indian government schemes, how to apply, or check your eligibility in English, Hindi, or Telugu.",
        "chat-input-placeholder": "Ask something about schemes...",
        "select-gender-prompt": "Select Gender",
        "select-state-prompt": "Select State"
    },
    Hindi: {
        "txt-app-title": "सरकारी योजना खोजक",
        "txt-app-subtitle": "एआई-संचालित पात्रता और निर्देशिका",
        "txt-nav-all": "भारत में सभी योजनाएं",
        "txt-nav-find": "मेरी योजनाएं खोजें",
        "txt-nav-received": "पहले से प्राप्त योजनाएं",
        "title-all-schemes": "सरकारी योजनाएं निर्देशिका",
        "desc-all-schemes": "पूरे भारत में वर्तमान में सक्रिय आधिकारिक राष्ट्रीय योजनाओं को ब्राउज़ और फ़िल्टर करें।",
        "scheme-search-placeholder": "नाम, लाभ या श्रेणी द्वारा योजनाएं खोजें...",
        "title-eligibility-form": "पात्रता जांचें",
        "desc-eligibility-form": "अपना प्रोफ़ाइल भरें या मिलान करने वाली एआई सिफारिशों को खोजने के लिए आवाज़ इनपुट का उपयोग करें।",
        "lbl-name": "पूरा नाम",
        "lbl-age": "आयु (वर्ष)",
        "lbl-gender": "लिंग",
        "lbl-state": "राज्य / केंद्र शासित प्रदेश",
        "lbl-occupation": "व्यवसाय",
        "lbl-income": "वार्षिक पारिवारिक आय (₹)",
        "txt-btn-find": "मेरी योजनाएं खोजें",
        "txt-ready-ai": "एआई सलाहकार तैयार है",
        "txt-ready-ai-desc": "लाभांश संरचना और पात्रता स्कोर का मूल्यांकन करने के लिए एलएलएएमए-3.3 एआई को अपना प्रोफ़ाइल सबमिट करें।",
        "txt-analyzing": "पात्रता का विश्लेषण किया जा रहा है...",
        "txt-analyzing-desc": "राज्य नीतियों, राष्ट्रीय केंद्रीय योजनाओं को स्कैन करना और Groq एआई के साथ मिलान स्कोर की गणना करना।",
        "txt-matches-found": "पात्र योजनाएं मिलीं",
        "txt-matched-for": "नागरिक प्रोफ़ाइल के लिए मिलान किया गया",
        "txt-download-pdf": "पीडीएफ डाउनलोड",
        "title-received-schemes": "प्राप्त योजना ट्रैकर",
        "desc-received-schemes": "सरकार से पहले से प्राप्त किए गए लाभों का एक डिजिटल रिकॉर्ड रखें।",
        "title-add-received": "योजना लाभ रिकॉर्ड करें",
        "lbl-rec-name": "योजना का नाम",
        "lbl-rec-date": "प्राप्ति की तारीख",
        "lbl-rec-amount": "लाभ का विवरण (जैसे ₹2000, मुफ्त गैस)",
        "lbl-rec-notes": "टिप्पणी / नोट्स",
        "txt-btn-add-received": "रिकॉर्ड में जोड़ें",
        "title-received-list": "योजना प्राप्ति इतिहास",
        "th-scheme": "योजना",
        "th-date": "तारीख",
        "th-benefit": "लाभ का विवरण",
        "th-notes": "नोट्स",
        "msg-no-records": "अभी तक कोई योजना दर्ज नहीं की गई है। बाईं ओर दिए गए फ़ॉर्म का उपयोग करके अपने लाभ जोड़ें।",
        "txt-official-portals": "आधिकारिक भारत सरकार पोर्टल",
        "txt-footer-disclaimer": "&copy; 2026 सरकारी योजना खोजक। शैक्षिक पोर्टफोलियो के लिए Groq Llama-3.3 के साथ निर्मित। आधिकारिक पोर्टलों के साथ हमेशा पात्रता की जांच करें।",
        "txt-voice-listening": "सुन रहा है...",
        "txt-voice-speak": "कृपया अपने माइक्रोफ़ोन में स्पष्ट रूप से बोलें।",
        "txt-chat-bot-title": "योजना सहायक (एआई)",
        "txt-chat-bot-status": "ऑनलाइन",
        "txt-chat-welcome": "नमस्ते! मैं आपका एआई योजना सहायक (सहायक) हूं। आप मुझसे भारतीय सरकारी योजनाओं, आवेदन कैसे करें, या अंग्रेजी, हिंदी या तेलुगु में अपनी पात्रता के बारे में कोई भी प्रश्न पूछ सकते हैं।",
        "chat-input-placeholder": "योजनाओं के बारे में कुछ पूछें...",
        "select-gender-prompt": "लिंग चुनें",
        "select-state-prompt": "राज्य चुनें"
    },
    Telugu: {
        "txt-app-title": "ప్రభుత్వ పథకాల శోధన",
        "txt-app-subtitle": "AI-ఆధారిత అర్హత & డైరెక్టరీ",
        "txt-nav-all": "భారతదేశంలో అన్ని పథకాలు",
        "txt-nav-find": "నా పథకాలను కనుగొనండి",
        "txt-nav-received": "ఇప్పటికే పొందిన పథకాలు",
        "title-all-schemes": "ప్రభుత్వ పథకాల డైరెక్టరీ",
        "desc-all-schemes": "భారతదేశంలో ప్రస్తుతం క్రియాశీలంగా ఉన్న అధికారిక జాతీయ పథకాలను శోధించండి మరియు ఫిల్టర్ చేయండి.",
        "scheme-search-placeholder": "పేరు, ప్రయోజనాలు లేదా వర్గం ద్వారా పథకాలను శోధించండి...",
        "title-eligibility-form": "అర్హతను తనిఖీ చేయండి",
        "desc-eligibility-form": "సరిపోలే AI సిఫార్సులను కనుగొనడానికి మీ ప్రొఫైల్‌ను పూరించండి లేదా వాయిస్ ఇన్‌పుట్‌ని ఉపయోగించండి.",
        "lbl-name": "పూర్తి పేరు",
        "lbl-age": "వయస్సు (సంవత్సరాలు)",
        "lbl-gender": "లింగం",
        "lbl-state": "రాష్ట్రం / యుటి",
        "lbl-occupation": "ఉద్యోగం / వృత్తి",
        "lbl-income": "వార్షిక కుటుంబ ఆదాయం (₹)",
        "txt-btn-find": "నా పథకాలను కనుగొనండి",
        "txt-ready-ai": "AI సలహాదారు సిద్ధంగా ఉన్నారు",
        "txt-ready-ai-desc": "అర్హత స్కోర్లు మరియు ప్రయోజనాలను మూల్యాంకనం చేయడానికి Llama-3.3 AI కి మీ ప్రొఫైల్‌ను సమర్పించండి.",
        "txt-analyzing": "అర్హతను విశ్లేషిస్తోంది...",
        "txt-analyzing-desc": "రాష్ట్ర విధానాలు, జాతీయ కేంద్ర పథకాలను స్కాన్ చేయడం మరియు Groq AI తో సరిపోలే అర్హతను లెక్కించడం.",
        "txt-matches-found": "అర్హత గల పథకాలు కనుగొనబడ్డాయి",
        "txt-matched-for": "పౌర ప్రొఫైల్ కోసం సరిపోలింది",
        "txt-download-pdf": "PDF డౌన్‌లోడ్",
        "title-received-schemes": "పొందిన పథకాల ట్రాకర్",
        "desc-received-schemes": "మీరు ప్రభుత్వం నుండి ఇప్పటికే పొందిన ప్రయోజనాల డిజిటల్ రికార్డును ఉంచండి.",
        "title-add-received": "పథకం ప్రయోజనాన్ని నమోదు చేయండి",
        "lbl-rec-name": "పథకం పేరు",
        "lbl-rec-date": "పొందిన తేదీ",
        "lbl-rec-amount": "ప్రయోజనం వివరాలు (ఉదా. ₹2000, ఉచిత పొయ్యి)",
        "lbl-rec-notes": "రిమార్కులు / గమనికలు",
        "txt-btn-add-received": "రికార్డులలో చేర్చండి",
        "title-received-list": "పథకాల రసీదు చరిత్ర",
        "th-scheme": "పథకం",
        "th-date": "తేదీ",
        "th-benefit": "ప్రయోజనం వివరాలు",
        "th-notes": "గమనికలు",
        "msg-no-records": "ఇంకా ఎలాంటి పథకాలు నమోదు కాలేదు. ఎడమ వైపున ఉన్న ఫారమ్‌ను ఉపయోగించి మీ ప్రయోజనాలను జోడించండి.",
        "txt-official-portals": "భారత ప్రభుత్వ అధికారిక పోర్టల్స్",
        "txt-footer-disclaimer": "&copy; 2026 ప్రభుత్వ పథకాల శోధన. విద్యా ప్రయోజనాల కోసం Groq Llama-3.3 తో నిర్మించబడింది. ఎల్లప్పుడూ అధికారిక పోర్టల్‌లతో అర్హతను సరిచూసుకోండి.",
        "txt-voice-listening": "వింటోంది...",
        "txt-voice-speak": "దయచేసి మీ మైక్రోఫోన్‌లో స్పష్టంగా మాట్లాడండి.",
        "txt-chat-bot-title": "పథకం సహాయక్ (AI)",
        "txt-chat-bot-status": "ఆన్‌లైన్",
        "txt-chat-welcome": "నమస్తే! నేను మీ AI పథకాల సహాయకుడిని (సహాయక్). మీరు నన్ను భారత ప్రభుత్వ పథకాలు, ఎలా దరఖాస్తు చేయాలి లేదా ఇంగ్లీష్, హిందీ లేదా తెలుగులో మీ అర్హత గురించి ఏవైనా ప్రశ్నలు అడగవచ్చు.",
        "chat-input-placeholder": "పథకాల గురించి ఏదైనా అడగండి...",
        "select-gender-prompt": "లింగం ఎంచుకోండి",
        "select-state-prompt": "రాష్ట్రాన్ని ఎంచుకోండి"
    },
    Kannada: {
        "txt-app-title": "ಸರ್ಕಾರಿ ಯೋಜನೆ ಶೋಧಕ",
        "txt-app-subtitle": "AI-ಆಧಾರಿತ ಅರ್ಹತೆ ಮತ್ತು ಡೈರೆಕ್ಟರಿ",
        "txt-nav-all": "ಭಾರತದಲ್ಲಿನ ಎಲ್ಲಾ ಯೋಜನೆಗಳು",
        "txt-nav-find": "ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
        "txt-nav-received": "ಈಗಾಗಲೇ ಪಡೆದ ಯೋಜನೆಗಳು",
        "title-all-schemes": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಡೈರೆಕ್ಟರಿ",
        "desc-all-schemes": "ಭಾರತದಾದ್ಯಂತ ಪ್ರಸ್ತುತ ಸಕ್ರಿಯವಾಗಿರುವ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಯೋಜನೆಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ ಮತ್ತು ಫಿಲ್ಟರ್ ಮಾಡಿ.",
        "scheme-search-placeholder": "ಹೆಸರು, ಪ್ರಯೋಜನಗಳು ಅಥವಾ ವರ್ಗದ ಮೂಲಕ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ...",
        "title-eligibility-form": "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        "desc-eligibility-form": "ಸರಿಹೊಂದುವ AI ಶಿಫಾರಸುಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಭರ್ತಿ ಮಾಡಿ ಅಥವಾ ವಾಯಿಸ್ ಇನ್‌ಪುಟ್ ಬಳಸಿ.",
        "lbl-name": "ಪೂರ್ಣ ಹೆಸರು",
        "lbl-age": "ವಯಸ್ಸು (ವರ್ಷಗಳು)",
        "lbl-gender": "ಲಿಂಗ",
        "lbl-state": "ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ",
        "lbl-occupation": "ಉದ್ಯೋಗ / ವೃತ್ತಿ",
        "lbl-income": "वार्षिक ಕೌಟುಂಬಿಕ ಆದಾಯ (₹)",
        "txt-btn-find": "ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
        "txt-ready-ai": "AI ಸಲಹೆಗಾರ ಸಿದ್ಧವಾಗಿದೆ",
        "txt-ready-ai-desc": "ಅರ್ಹತಾ ಅಂಕಗಳು ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲು Llama-3.3 AI ಗೆ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಸಲ್ಲಿಸಿ.",
        "txt-analyzing": "ಅರ್ಹತೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
        "txt-analyzing-desc": "ರಾಜ್ಯ ನೀತಿಗಳು, ರಾಷ್ಟ್ರೀಯ ಕೇಂದ್ರ ಯೋಜನೆಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ ಮತ್ತು Groq AI ಸಹಾಯದಿಂದ ಅರ್ಹತೆ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ.",
        "txt-matches-found": "ಅರ್ಹ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿವೆ",
        "txt-matched-for": "ನಾಗರಿಕ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗಿದೆ",
        "txt-download-pdf": "PDF ಡೌನ್‌ಲೋಡ್",
        "title-received-schemes": "ಪಡೆದ ಯೋಜನೆಗಳ ಟ್ರ್ಯಾಕರ್",
        "desc-received-schemes": "ನೀವು ಸರ್ಕಾರದಿಂದ ಈಗಾಗಲೇ ಪಡೆದಿರುವ ಪ್ರಯೋಜನಗಳ ಡಿಜಿಟಲ್ ದಾಖಲೆಯನ್ನು ಇರಿಸಿ.",
        "title-add-received": "ಯೋಜನೆಯ ಪ್ರಯೋಜನವನ್ನು ದಾಖಲಿಸಿ",
        "lbl-rec-name": "ಯೋಜನೆಯ ಹೆಸರು",
        "lbl-rec-date": "ಪಡೆದ ದಿನಾಂಕ",
        "lbl-rec-amount": "ಪ್ರಯೋಜನದ ವಿವರಗಳು (ಉದಾ. ₹2000, ಉಚಿತ ಒಲೆ)",
        "lbl-rec-notes": "ಷರಾ / ಟಿಪ್ಪಣಿಗಳು",
        "txt-btn-add-received": "ದಾಖಲೆಗಳಿಗೆ ಸೇರಿಸಿ",
        "title-received-list": "ಯೋಜನೆ ಸ್ವೀಕೃತಿ ಇತಿಹಾಸ",
        "th-scheme": "ಯೋಜನೆ",
        "th-date": "ದಿನಾಂಕ",
        "th-benefit": "ಪ್ರಯೋಜನದ ವಿವರಗಳು",
        "th-notes": "ಟಿಪ್ಪಣಿಗಳು",
        "msg-no-records": "ಇನ್ನೂ ಯಾವುದೇ ಯೋಜನೆಗಳನ್ನು ದಾಖಲಿಸಲಾಗಿಲ್ಲ. ಎಡಭಾಗದಲ್ಲಿರುವ ಫಾರಂ ಬಳಸಿ ನಿಮ್ಮ ಪ್ರಯೋಜನಗಳನ್ನು ಸೇರಿಸಿ.",
        "txt-official-portals": "ಅಧಿಕೃತ ಭಾರತ ಸರ್ಕಾರದ ಪೋರ್ಟಲ್‌ಗಳು",
        "txt-footer-disclaimer": "&copy; 2026 ಸರ್ಕಾರಿ ಯೋಜನೆ ಶೋಧಕ. ಶೈಕ್ಷಣಿಕ ಪೋರ್ಟ್‌ಫೋಲಿಯೋಗಾಗಿ Groq Llama-3.3 ನೊಂದಿಗೆ ನಿರ್ಮಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳೊಂದಿಗೆ ಅರ್ಹತೆಯನ್ನು ಯಾವಾಗಲೂ ಪರಿಶೀಲಿಸಿ.",
        "txt-voice-listening": "ಕೇಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ...",
        "txt-voice-speak": "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮೈಕ್ರೊಫೋನ್‌ನಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.",
        "txt-chat-bot-title": "ಯೋಜನಾ ಸಹಾಯಕ (AI)",
        "txt-chat-bot-status": "ಆನ್‌ಲೈನ್",
        "txt-chat-welcome": "ನಮಸ್ತೆ! ನಾನು ನಿಮ್ಮ AI ಯೋಜನಾ ಸಹಾಯಕ (ಸಹಾಯಕ). ನೀವು ನನ್ನ ಬಳಿ ಭಾರತೀಯ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ ಅಥವಾ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತೆಲುಗು ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಹತೆ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಬಹುದು.",
        "chat-input-placeholder": "ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ...",
        "select-gender-prompt": "ಲಿಂಗವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
        "select-state-prompt": "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ"
    }
};

// Global Application State Variables
let localSchemes = [];
let receivedRecords = [];
let activeLanguage = 'English';
let chatHistory = [];

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Components
    initTheme();
    initTabs();
    initLanguage();
    loadSchemesData();
    initReceivedTracker();
    initVoiceInput();
    initChatbot();

    // Event listener for AI eligibility search form
    const eligibilityForm = document.getElementById("eligibility-form");
    if (eligibilityForm) {
        eligibilityForm.addEventListener("submit", handleEligibilitySubmit);
    }

    // PDF Download Event
    const pdfBtn = document.getElementById("btn-download-pdf");
    if (pdfBtn) {
        pdfBtn.addEventListener("click", downloadResultsPDF);
    }
});

/* Theme Handling (Light / Dark Toggle) */
function initTheme() {
    const themeToggleBtn = document.getElementById("theme-toggle");
    const body = document.body;

    // Load saved preference
    const savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "light") {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
    } else {
        body.classList.add("dark-theme");
        body.classList.remove("light-theme");
    }

    themeToggleBtn.addEventListener("click", () => {
        if (body.classList.contains("dark-theme")) {
            body.classList.remove("dark-theme");
            body.classList.add("light-theme");
            localStorage.setItem("theme", "light");
        } else {
            body.classList.remove("light-theme");
            body.classList.add("dark-theme");
            localStorage.setItem("theme", "dark");
        }
    });
}

/* Navigation Tabs Control */
function initTabs() {
    const tabButtons = document.querySelectorAll(".nav-tab");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetTab = btn.getAttribute("data-tab");

            // Update button active state
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Toggle Panel Visibility
            tabPanels.forEach(panel => {
                if (panel.id === targetTab) {
                    panel.classList.add("active");
                } else {
                    panel.classList.remove("active");
                }
            });
        });
    });
}

/* Language Selection & Local Shell Translation */
function initLanguage() {
    const langSelect = document.getElementById("lang-select");
    
    langSelect.addEventListener("change", (e) => {
        activeLanguage = e.target.value;
        translateUI(activeLanguage);
    });
}

function translateUI(lang) {
    const translations = uiTranslations[lang];
    if (!translations) return;

    // Translate all standard text elements
    for (const [id, value] of Object.entries(translations)) {
        const el = document.getElementById(id);
        if (el) {
            // Adjust translation insertion based on tags
            if (id === "scheme-search-placeholder" || id === "chat-input-placeholder") {
                // Placeholder attributes
                const inputEl = document.getElementById(id === "scheme-search-placeholder" ? "scheme-search" : "chat-user-message");
                if (inputEl) inputEl.setAttribute("placeholder", value);
            } else if (id === "select-gender-prompt") {
                const opt = document.querySelector("#input-gender option[value='']");
                if (opt) opt.textContent = value;
            } else if (id === "select-state-prompt") {
                const opt = document.querySelector("#input-state option[value='']");
                if (opt) opt.textContent = value;
            } else {
                // Inner HTML/Text
                el.innerHTML = value;
            }
        }
    }
}

/* Load Schemes directory data from server */
async function loadSchemesData() {
    try {
        const response = await fetch("/api/all-schemes");
        if (!response.ok) throw new Error("Failed to fetch schemes data");
        localSchemes = await response.json();
        
        // Render directory list
        renderSchemesDirectory(localSchemes);
        
        // Setup Search/Filter input triggers
        const searchInput = document.getElementById("scheme-search");
        const categoryFilter = document.getElementById("category-filter");
        
        const filterHandler = () => {
            const query = searchInput.value.toLowerCase().trim();
            const category = categoryFilter.value;
            
            const filtered = localSchemes.filter(scheme => {
                const matchesSearch = scheme.name.toLowerCase().includes(query) || 
                                     scheme.details.toLowerCase().includes(query) || 
                                     scheme.benefit.toLowerCase().includes(query);
                const matchesCategory = (category === "All") || 
                                       (scheme.category.toLowerCase().includes(category.toLowerCase())) ||
                                       (category === "Female" && scheme.gender.toLowerCase() === "female");
                return matchesSearch && matchesCategory;
            });
            renderSchemesDirectory(filtered);
        };

        searchInput.addEventListener("input", filterHandler);
        categoryFilter.addEventListener("change", filterHandler);

        // Populate Scheme selection in the Received form in Tab 3
        populateReceivedFormDropdown();

    } catch (err) {
        console.error("Error loading schemes:", err);
        const grid = document.getElementById("all-schemes-grid");
        if (grid) {
            grid.innerHTML = `<div class="error-msg glass-card">Error loading schemes directory. Please try reloading the page. Details: ${err.message}</div>`;
        }
    }
}

// Render local scheme directory
function renderSchemesDirectory(schemes) {
    const grid = document.getElementById("all-schemes-grid");
    if (!grid) return;
    
    if (schemes.length === 0) {
        grid.innerHTML = `<div class="no-results-msg glass-card" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-secondary);">No matching schemes found. Adjust your search or filters.</div>`;
        return;
    }

    grid.innerHTML = schemes.map(scheme => {
        // Check if user has marked this scheme as received
        const isRec = receivedRecords.some(r => r.name === scheme.name);
        
        return `
            <div class="scheme-card glass-card">
                <div>
                    <div class="scheme-card-header">
                        <h3>${scheme.name}</h3>
                        <span class="category-tag">${scheme.category}</span>
                    </div>
                    <div class="scheme-card-body">
                        <p class="scheme-desc-text">${scheme.details}</p>
                        <div class="scheme-details-grid">
                            <div class="detail-item"><strong>Eligibility:</strong> ${scheme.age}, ${scheme.gender}, ${scheme.occupation}</div>
                            <div class="detail-item"><strong>Income Limit:</strong> ${scheme.income}</div>
                        </div>
                    </div>
                </div>
                <div class="scheme-card-actions">
                    <a href="${scheme.apply_link}" target="_blank" class="apply-btn-link">
                        <span>Official Website</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <button class="save-record-btn ${isRec ? 'active' : ''}" 
                            onclick="toggleDirectReceived('${encodeURIComponent(scheme.name)}')" 
                            title="${isRec ? 'Marked as received' : 'Mark as received'}">
                        <i class="fa-solid fa-check"></i>
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

/* Web Speech API Voice Dictation */
function initVoiceInput() {
    const voiceButtons = document.querySelectorAll(".voice-btn");
    const voiceOverlay = document.getElementById("voice-overlay");
    const cancelVoiceBtn = document.getElementById("btn-cancel-voice");
    
    // Check Speech Recognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        // Disable mic icons if not supported
        voiceButtons.forEach(btn => btn.style.display = "none");
        return;
    }

    let recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    let currentTargetInputId = null;

    voiceButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            currentTargetInputId = btn.getAttribute("data-target");
            const targetEl = document.getElementById(currentTargetInputId);
            if (!targetEl) return;
            
            // Set recognition language based on active selection
            if (activeLanguage === 'Hindi') recognition.lang = 'hi-IN';
            else if (activeLanguage === 'Telugu') recognition.lang = 'te-IN';
            else if (activeLanguage === 'Kannada') recognition.lang = 'kn-IN';
            else recognition.lang = 'en-IN';

            // Start listening
            try {
                recognition.start();
                voiceOverlay.classList.remove("hidden");
            } catch (err) {
                console.error("Speech Recognition start error:", err);
            }
        });
    });

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const targetInput = document.getElementById(currentTargetInputId);
        if (targetInput) {
            // Strip punctuation for numbers
            if (targetInput.type === 'number') {
                const cleanNum = transcript.replace(/[^0-9]/g, '');
                targetInput.value = cleanNum;
            } else {
                targetInput.value = transcript;
            }
            // Trigger input styling event
            targetInput.focus();
        }
        voiceOverlay.classList.add("hidden");
    };

    recognition.onerror = (event) => {
        console.error("Speech Recognition Error:", event.error);
        voiceOverlay.classList.add("hidden");
        alert("Voice recognition failed: " + event.error);
    };

    recognition.onend = () => {
        voiceOverlay.classList.add("hidden");
    };

    cancelVoiceBtn.addEventListener("click", () => {
        recognition.abort();
        voiceOverlay.classList.add("hidden");
    });
}

/* AI Matching (Check Eligibility Form Submit) */
async function handleEligibilitySubmit(e) {
    e.preventDefault();

    const name = document.getElementById("input-name").value;
    const age = document.getElementById("input-age").value;
    const gender = document.getElementById("input-gender").value;
    const state = document.getElementById("input-state").value;
    const occupation = document.getElementById("input-occupation").value;
    const income = document.getElementById("input-income").value;

    const emptyState = document.getElementById("results-empty");
    const loadingState = document.getElementById("results-loading");
    const contentState = document.getElementById("results-content");
    const listContainer = document.getElementById("eligible-schemes-list");

    // Toggle states
    emptyState.classList.add("hidden");
    loadingState.classList.remove("hidden");
    contentState.classList.add("hidden");

    // Update text prompts in loading screen based on active language
    const translatingLabel = uiTranslations[activeLanguage]["txt-analyzing"] || "Analyzing Eligibility...";
    const translatingDesc = uiTranslations[activeLanguage]["txt-analyzing-desc"] || "Scanning policies...";
    document.getElementById("txt-analyzing").textContent = translatingLabel;
    document.getElementById("txt-analyzing-desc").textContent = translatingDesc;

    // Build profile object for chatbot reference
    window.currentUserProfile = { name, age, gender, state, occupation, income };

    try {
        const response = await fetch("/api/find-schemes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name, age, gender, state, occupation, income,
                language: activeLanguage
            })
        });

        if (!response.ok) throw new Error("Server returned an error");
        const data = await response.json();

        if (data.status === "success" && data.schemes) {
            renderEligibleSchemes(data.schemes);
            loadingState.classList.add("hidden");
            contentState.classList.remove("hidden");
        } else {
            throw new Error(data.message || "Failed to retrieve matching schemes.");
        }

    } catch (err) {
        console.error("Eligibility Find Error:", err);
        loadingState.classList.add("hidden");
        emptyState.classList.remove("hidden");
        alert("Error retrieving scheme suggestions: " + err.message);
    }
}

// Render matching results from AI
function renderEligibleSchemes(schemes) {
    const listContainer = document.getElementById("eligible-schemes-list");
    if (!listContainer) return;

    if (schemes.length === 0) {
        listContainer.innerHTML = `<div class="no-results-msg glass-card" style="padding:40px; text-align:center; color:var(--text-secondary);">No eligible schemes found for this profile. Try relaxing income parameters or check other occupations.</div>`;
        return;
    }

    listContainer.innerHTML = schemes.map((s, idx) => {
        const isRec = receivedRecords.some(r => r.name.toLowerCase() === s.name.toLowerCase());
        
        return `
            <div class="eligible-card glass-card">
                <div class="eligible-header">
                    <div class="eligible-header-left">
                        <h4>${s.name}</h4>
                        <span class="eligible-score-badge">
                            <i class="fa-solid fa-bullseye"></i> ${s.match_score || 100}% Match
                        </span>
                    </div>
                </div>
                <div class="eligible-details">
                    <div class="info-block">
                        <strong><i class="fa-solid fa-list-check"></i> Eligibility Criteria</strong>
                        <p>${s.eligibility}</p>
                    </div>
                    <div class="info-block">
                        <strong><i class="fa-solid fa-gift"></i> Benefits Provided</strong>
                        <p>${s.benefits}</p>
                    </div>
                    <div class="info-block">
                        <strong><i class="fa-solid fa-circle-info"></i> How to Apply</strong>
                        <p>${s.process}</p>
                    </div>
                </div>
                <div class="eligible-actions">
                    <a href="${s.apply_link.startsWith('http') ? s.apply_link : 'https://www.myscheme.gov.in/'}" target="_blank" class="apply-btn-link">
                        <span>Apply Online</span> <i class="fa-solid fa-square-arrow-up-right"></i>
                    </a>
                    <button class="received-toggle-btn ${isRec ? 'received' : ''}" 
                            onclick="toggleEligibleReceived(this, '${encodeURIComponent(s.name)}', '${encodeURIComponent(s.benefits)}')">
                        <i class="fa-solid fa-check"></i>
                        <span>${isRec ? 'Received' : 'Mark Received'}</span>
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

/* Download AI Recommendations Report as PDF */
function downloadResultsPDF() {
    const resultsContainer = document.getElementById("results-content");
    const nameVal = document.getElementById("input-name").value || "Citizen";
    const dateStr = new Date().toLocaleDateString();

    const opt = {
        margin:       [15, 15],
        filename:     `GovScheme_Report_${nameVal.replace(/\s+/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Construct a printable format wrapper so the dark backgrounds don't waste toner, or we preserve colors cleanly
    const printElement = document.createElement("div");
    printElement.className = document.body.className; // Maintain theme colors
    printElement.style.padding = "20px";
    printElement.style.maxWidth = "800px";
    
    printElement.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid var(--primary); padding-bottom: 15px;">
            <h1 style="color: var(--primary); margin-bottom: 5px;">Government Scheme Match Report</h1>
            <p style="color: var(--text-secondary); margin: 0;">AI-Generated Match Recommendation for <strong>${nameVal}</strong></p>
            <p style="color: var(--text-muted); font-size: 11px; margin-top: 5px;">Date Generated: ${dateStr}</p>
        </div>
        <div>
            ${document.getElementById("eligible-schemes-list").innerHTML}
        </div>
        <div style="text-align: center; margin-top: 40px; border-top: 1px solid var(--card-border); padding-top: 10px; font-size: 10px; color: var(--text-muted);">
            Generated by GovScheme Finder. Keep this digital copy as reference. Verify official applications on official central or state portals.
        </div>
    `;

    // Temporarily append to body to render, then download, then remove
    document.body.appendChild(printElement);
    
    // Hide buttons inside printElement so they don't render in PDF
    const actionBtns = printElement.querySelectorAll(".eligible-actions");
    actionBtns.forEach(btn => btn.style.display = "none");

    html2pdf().from(printElement).set(opt).save().then(() => {
        document.body.removeChild(printElement);
    }).catch(err => {
        console.error("PDF generation failed:", err);
        document.body.removeChild(printElement);
        alert("Failed to download PDF. Please try again.");
    });
}

/* TAB 3: Already Received Scheme Tracker Logic */
function initReceivedTracker() {
    // Load existing records
    receivedRecords = JSON.parse(localStorage.getItem("received_schemes_records")) || [];
    
    renderReceivedRecordsTable();

    const recForm = document.getElementById("received-form");
    if (recForm) {
        recForm.addEventListener("submit", handleAddReceivedRecord);
    }

    const clearBtn = document.getElementById("btn-clear-records");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to clear all receipt history? This cannot be undone.")) {
                receivedRecords = [];
                saveReceivedRecords();
                renderReceivedRecordsTable();
                
                // Refresh Directory and Eligibility views
                loadSchemesData();
                const submitBtn = document.getElementById("btn-submit");
                if (submitBtn && !document.getElementById("results-content").classList.contains("hidden")) {
                    document.getElementById("eligibility-form").dispatchEvent(new Event("submit"));
                }
            }
        });
    }
}

// Populate received form dropdown list of schemes
function populateReceivedFormDropdown() {
    const dropdown = document.getElementById("rec-scheme-name");
    if (!dropdown) return;
    
    dropdown.innerHTML = '<option value="" disabled selected>Choose a scheme...</option>' + 
        localSchemes.map(s => `<option value="${s.name}">${s.name}</option>`).join("");
}

// Add a receipt record via the form
function handleAddReceivedRecord(e) {
    e.preventDefault();
    
    const schemeName = document.getElementById("rec-scheme-name").value;
    const dateReceived = document.getElementById("rec-date").value;
    const amountVal = document.getElementById("rec-amount").value;
    const notesVal = document.getElementById("rec-notes").value;

    const newRecord = {
        id: 'rec_' + Date.now(),
        name: schemeName,
        date: dateReceived,
        amount: amountVal,
        notes: notesVal || "-"
    };

    receivedRecords.push(newRecord);
    saveReceivedRecords();
    renderReceivedRecordsTable();
    
    // Reset form
    document.getElementById("received-form").reset();
    
    // Refresh lists
    renderSchemesDirectory(localSchemes);
    // If AI results are loaded, re-evaluate
    if (!document.getElementById("results-content").classList.contains("hidden")) {
        document.getElementById("eligibility-form").dispatchEvent(new Event("submit"));
    }
}

// Save records to local storage
function saveReceivedRecords() {
    localStorage.setItem("received_schemes_records", JSON.stringify(receivedRecords));
}

// Render receipt table
function renderReceivedRecordsTable() {
    const tbody = document.getElementById("received-records-tbody");
    if (!tbody) return;

    if (receivedRecords.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-table-row">
                <td colspan="5" class="no-records-msg" id="msg-no-records">No schemes recorded yet. Add your benefits using the form on the left.</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = receivedRecords.map(rec => `
        <tr>
            <td><strong>${rec.name}</strong></td>
            <td>${new Date(rec.date).toLocaleDateString()}</td>
            <td>${rec.amount}</td>
            <td>${rec.notes}</td>
            <td>
                <button class="delete-record-btn" onclick="deleteReceivedRecord('${rec.id}')" title="Delete record">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");
}

// Delete specific receipt record
window.deleteReceivedRecord = function(id) {
    receivedRecords = receivedRecords.filter(r => r.id !== id);
    saveReceivedRecords();
    renderReceivedRecordsTable();
    
    // Refresh directories
    renderSchemesDirectory(localSchemes);
    if (!document.getElementById("results-content").classList.contains("hidden")) {
        document.getElementById("eligibility-form").dispatchEvent(new Event("submit"));
    }
}

// Toggle scheme state directly from Directory Cards
window.toggleDirectReceived = function(encodedName) {
    const schemeName = decodeURIComponent(encodedName);
    const existingIdx = receivedRecords.findIndex(r => r.name.toLowerCase() === schemeName.toLowerCase());
    
    if (existingIdx > -1) {
        // Remove it
        receivedRecords.splice(existingIdx, 1);
    } else {
        // Add default record
        const newRecord = {
            id: 'rec_' + Date.now(),
            name: schemeName,
            date: new Date().toISOString().split('T')[0],
            amount: "Self-Reported Eligibility Check",
            notes: "Recorded via directory checkmark."
        };
        receivedRecords.push(newRecord);
    }
    
    saveReceivedRecords();
    renderReceivedRecordsTable();
    renderSchemesDirectory(localSchemes);
}

// Toggle received state from AI Eligibility results card
window.toggleEligibleReceived = function(btn, encodedName, encodedBenefits) {
    const name = decodeURIComponent(encodedName);
    const benefits = decodeURIComponent(encodedBenefits);
    
    const existingIdx = receivedRecords.findIndex(r => r.name.toLowerCase() === name.toLowerCase());
    
    if (existingIdx > -1) {
        // Already exists, delete
        receivedRecords.splice(existingIdx, 1);
        btn.classList.remove("received");
        btn.querySelector("span").textContent = "Mark Received";
    } else {
        // Add
        const newRecord = {
            id: 'rec_' + Date.now(),
            name: name,
            date: new Date().toISOString().split('T')[0],
            amount: benefits.substring(0, 40) + "...",
            notes: "Matched using AI Eligibility Evaluator."
        };
        receivedRecords.push(newRecord);
        btn.classList.add("received");
        btn.querySelector("span").textContent = "Received";
    }
    
    saveReceivedRecords();
    renderReceivedRecordsTable();
    renderSchemesDirectory(localSchemes);
}


/* Floating AI Chatbot Assistant Logic */
function initChatbot() {
    const toggleBtn = document.getElementById("chatbot-toggle-btn");
    const chatPanel = document.getElementById("chatbot-panel");
    const closeIcon = toggleBtn.querySelector(".chat-close-icon");
    const openIcon = toggleBtn.querySelector(".chat-open-icon");
    const chatForm = document.getElementById("chat-input-form");
    const userMessageInput = document.getElementById("chat-user-message");
    const messagesContainer = document.getElementById("chat-messages-container");
    const suggestions = document.querySelectorAll(".chat-suggest-btn");

    // Toggle Chat visibility
    toggleBtn.addEventListener("click", () => {
        const isHidden = chatPanel.classList.contains("hidden");
        if (isHidden) {
            chatPanel.classList.remove("hidden");
            closeIcon.classList.remove("hidden");
            openIcon.classList.add("hidden");
            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        } else {
            chatPanel.classList.add("hidden");
            closeIcon.classList.add("hidden");
            openIcon.classList.remove("hidden");
        }
    });

    // Suggestion Buttons Click
    suggestions.forEach(btn => {
        btn.addEventListener("click", () => {
            const query = btn.getAttribute("data-query");
            userMessageInput.value = query;
            chatForm.dispatchEvent(new Event("submit"));
        });
    });

    // Chat submit event
    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const messageText = userMessageInput.value.trim();
        if (!messageText) return;

        // Append user bubble
        appendChatBubble("user", messageText);
        userMessageInput.value = "";
        
        // Add loading bot bubble
        const loadingId = appendChatBubble("bot", `<div class="cosmic-spinner" style="width: 20px; height: 20px; border-width: 2px;"></div>`, true);

        // Prepare profile context for LLM
        const userProfile = window.currentUserProfile || {};

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: messageText,
                    history: chatHistory,
                    language: activeLanguage,
                    profile: userProfile
                })
            });

            if (!response.ok) throw new Error("Bot communication failed");
            const data = await response.json();

            // Update loading bubble
            const botBubbleEl = document.getElementById(loadingId);
            if (botBubbleEl) {
                botBubbleEl.innerHTML = data.reply;
            }

            // Save conversation exchange
            chatHistory.push({ role: "user", content: messageText });
            chatHistory.push({ role: "assistant", content: data.reply });

        } catch (err) {
            console.error("Chatbot Error:", err);
            const botBubbleEl = document.getElementById(loadingId);
            if (botBubbleEl) {
                botBubbleEl.textContent = "Apologies, I encountered an issue connecting. Please try again in a moment.";
            }
        }
    });
}

function appendChatBubble(sender, text, isLoading = false) {
    const container = document.getElementById("chat-messages-container");
    if (!container) return;

    const bubbleId = 'bubble_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg ${sender}`;
    
    msgDiv.innerHTML = `
        <div class="chat-bubble" id="${bubbleId}">
            ${text}
        </div>
    `;

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
    
    return bubbleId;
}
