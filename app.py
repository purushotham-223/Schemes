import os
import json
import logging
import streamlit as st
from groq import Groq
from dotenv import load_dotenv
from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

# Set page configuration first
st.set_page_config(
    page_title="GovScheme Finder | AI-Powered Guidance",
    page_icon="🏛️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Load environment variables
load_dotenv()

# Logger setup
logging.basicConfig(level=logging.INFO)

# Load Groq API Key (defaulting to the requested key)
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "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")
client = Groq(api_key=GROQ_API_KEY)

# Helper function to load local schemes
def load_local_schemes():
    try:
        schemes_path = os.path.join(os.path.dirname(__file__), 'schemes_data.json')
        with open(schemes_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        st.error(f"Error loading schemes_data.json: {e}")
        return []

local_schemes = load_local_schemes()

# Translation Dictionary
translations = {
    "English": {
        "txt-app-title": "GovScheme Finder",
        "txt-app-subtitle": "AI-Powered Eligibility & Directory",
        "txt-nav-all": "All Schemes in India",
        "txt-nav-find": "Find My Schemes",
        "txt-nav-received": "Already Received Schemes",
        "title-all-schemes": "Government Schemes Directory",
        "desc-all-schemes": "Browse and filter official national schemes currently active across India.",
        "scheme-search-placeholder": "Search schemes by name, benefits, or category...",
        "title-eligibility-form": "Check Eligibility",
        "desc-eligibility-form": "Fill in your profile to discover matching AI recommendations.",
        "lbl-name": "Full Name",
        "lbl-age": "Age (Years)",
        "lbl-gender": "Gender",
        "lbl-state": "State / UT",
        "lbl-occupation": "Occupation",
        "lbl-income": "Annual Family Income (₹)",
        "txt-btn-find": "Find My Schemes",
        "txt-ready-ai": "AI Advisor Ready",
        "txt-ready-ai-desc": "Submit your profile to allow Llama-3.3 AI to evaluate matching criteria and eligibility scores.",
        "txt-analyzing": "Analyzing Eligibility...",
        "txt-analyzing-desc": "Scanning policies and calculating matching metrics using Groq AI.",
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
        "msg-no-records": "No schemes recorded yet. Add your benefits using the form.",
        "txt-official-portals": "Official Indian Government Portals",
        "txt-chat-bot-title": "Scheme Sahayak (AI Assistant)",
        "txt-chat-welcome": "Namaste! I am your AI Scheme assistant. You can ask me any questions about Indian government schemes, how to apply, or check your eligibility in English, Hindi, Telugu, or Kannada.",
        "chat-input-placeholder": "Ask something about schemes...",
        "select-gender-prompt": "Select Gender",
        "select-state-prompt": "Select State"
    },
    "Hindi": {
        "txt-app-title": "सरकारी योजना खोजक",
        "txt-app-subtitle": "एआई-संचालित पात्रता और निर्देशিকা",
        "txt-nav-all": "भारत में सभी योजनाएं",
        "txt-nav-find": "मेरी योजनाएं खोजें",
        "txt-nav-received": "पहले से प्राप्त योजनाएं",
        "title-all-schemes": "सरकारी योजनाएं निर्देशিকা",
        "desc-all-schemes": "पूरे भारत में वर्तमान में सक्रिय आधिकारिक राष्ट्रीय योजनाओं को ब्राउज़ और फ़िल्टर करें।",
        "scheme-search-placeholder": "नाम, लाभ या श्रेणी द्वारा योजनाएं खोजें...",
        "title-eligibility-form": "पात्रता जांचें",
        "desc-eligibility-form": "पात्रता सिफारिशों को खोजने के लिए अपना प्रोफ़ाइल भरें।",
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
        "txt-analyzing-desc": "नीतियों को स्कैन करना और Groq एआई के साथ मिलान स्कोर की गणना करना।",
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
        "msg-no-records": "अभी तक कोई योजना दर्ज नहीं की गई है।",
        "txt-official-portals": "आधिकारिक भारत सरकार पोर्टल",
        "txt-chat-bot-title": "योजना सहायक (एआई)",
        "txt-chat-welcome": "नमस्ते! मैं आपका एआई योजना सहायक हूं। आप मुझसे योजनाओं के बारे में अंग्रेजी, हिंदी, तेलुगु या कन्नड़ में कोई भी प्रश्न पूछ सकते हैं।",
        "chat-input-placeholder": "योजनाओं के बारे में कुछ पूछें...",
        "select-gender-prompt": "लिंग चुनें",
        "select-state-prompt": "राज्य चुनें"
    },
    "Telugu": {
        "txt-app-title": "ಪ್ರಭುತ್ವ ಪಥಕಾಲ ಶೋಧನ",
        "txt-app-subtitle": "AI-ಆಧಾರಿತ ಅರ್ಹತೆ & ಡೈರೆಕ್ಟರಿ",
        "txt-nav-all": "భారతదేశంలో అన్ని పథకాలు",
        "txt-nav-find": "నా పథకాలను కనుగొనండి",
        "txt-nav-received": "ఇప్పటికే పొందిన పథకాలు",
        "title-all-schemes": "ప్రభుత్వ పథకాల డైరెక్టరీ",
        "desc-all-schemes": "భారతదేశంలో ప్రస్తుతం క్రియాశీలంగా ఉన్న అధికారిక జాతీయ పథకాలను శోధించండి.",
        "scheme-search-placeholder": "పథకాలను శోధించండి...",
        "title-eligibility-form": "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        "desc-eligibility-form": "AI సిఫార్సులను కనుగొనడానికి మీ ప్రొఫైల్‌ను పూరించండి.",
        "lbl-name": "పూర్తి పేరు",
        "lbl-age": "వయస్సు (సంవತ್ಯరాలు)",
        "lbl-gender": "లింగం",
        "lbl-state": "రాష్ట్రం / యుటి",
        "lbl-occupation": "ఉద్యోగం / వృత్తి",
        "lbl-income": "వార్షಿಕ కుటుంబ ఆదాయం (₹)",
        "txt-btn-find": "నా పథకాలను కనుగొనండి",
        "txt-ready-ai": "AI సలహాదారు సిద్ధంగా ఉన్నారు",
        "txt-ready-ai-desc": "అర్హత స్కోర్లు మరియు ప్రయోజనాలను మూల్యాంకనం చేయడానికి Llama-3.3 AI కి ప్రొఫైల్‌ను సమర్పించండి.",
        "txt-analyzing": "అర్హతను విశ్లేషిస్తోంది...",
        "txt-analyzing-desc": "విధానాలను స్కాన్ చేయడం మరియు Groq AI తో అర్హతను లెక్కించడం.",
        "txt-matches-found": "అర్ಹత గల పథకాలు కనుగొనబడ్డాయి",
        "txt-matched-for": "పౌర ప్రొఫైల్ కోసం సరిపోలింది",
        "txt-download-pdf": "PDF డౌన్‌లోడ్",
        "title-received-schemes": "పొందిన పథకాల ట్రాకర్",
        "desc-received-schemes": "మీరు ప్రభుత్వం నుండి ఇప్పటికే పొందిన ప్రయోజనాల డిజిటల్ రికార్డును ఉంచండి.",
        "title-add-received": "పథకం ప్రయోజనాన్ని నమోదు చేయండి",
        "lbl-rec-name": "పథకం పేరు",
        "lbl-rec-date": "పొందిన తేదీ",
        "lbl-rec-amount": "ప్రయోజనం వివరాలు (ఉదా. ₹2000)",
        "lbl-rec-notes": "రిమార్కులు / గమనికలు",
        "txt-btn-add-received": "రికార్డులలో చేర్చండి",
        "title-received-list": "పథకాల రసీదు చరిత్ర",
        "th-scheme": "పథకం",
        "th-date": "తేదీ",
        "th-benefit": "ప్రయోజనం వివరాలు",
        "th-notes": "గమనికలు",
        "msg-no-records": "ఇంకా ఎలాంటి పథకాలు నమోదు కాలేదు.",
        "txt-official-portals": "భారత ప్రభుత్వ అధికారిక పోర్టల్స్",
        "txt-chat-bot-title": "పథకం సహాయక్ (AI)",
        "txt-chat-welcome": "నమస్తే! నేను మీ AI పథకాల సహాయకుడిని. మీరు నన్ను ఇంగ్లీష్, హిందీ, తెలుగు లేదా కన్నడలో ఏదైనా ప్రశ్న అడగవచ్చు.",
        "chat-input-placeholder": "పథకాల గురించి ఏదైనా అడగండి...",
        "select-gender-prompt": "లింగం ఎంచుకోండి",
        "select-state-prompt": "రాష్ట్రాన్ని ఎంచుకోండి"
    },
    "Kannada": {
        "txt-app-title": "ಸರ್ಕಾರಿ ಯೋಜನೆ ಶೋಧಕ",
        "txt-app-subtitle": "AI-ಆಧಾರಿತ ಅರ್ಹತೆ ಮತ್ತು ಡೈರೆಕ್ಟರಿ",
        "txt-nav-all": "ಭಾರತದಲ್ಲಿನ ಎಲ್ಲಾ ಯೋಜನೆಗಳು",
        "txt-nav-find": "ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
        "txt-nav-received": "ಈಗಾಗಲೇ ಪಡೆದ ಯೋಜನೆಗಳು",
        "title-all-schemes": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಡೈರೆಕ್ಟರಿ",
        "desc-all-schemes": "ಭಾರತದಾದ್ಯಂತ ಪ್ರಸ್ತುತ ಸಕ್ರಿಯವಾಗಿರುವ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಯೋಜನೆಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ ಮತ್ತು ಫಿಲ್ಟರ್ ಮಾಡಿ.",
        "scheme-search-placeholder": "ಹೆಸರು, ಪ್ರಯೋಜನಗಳು ಅಥವಾ ವರ್ಗದ ಮೂಲಕ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ...",
        "title-eligibility-form": "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        "desc-eligibility-form": "ಸರಿಹೊಂದುವ AI ಶಿಫಾರಸುಗಳನ್ನು ಅನ್ವೇಷಿಸಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
        "lbl-name": "ಪೂರ್ಣ ಹೆಸರು",
        "lbl-age": "ವಯಸ್ಸು (ವರ್ಷಗಳು)",
        "lbl-gender": "ಲಿಂಗ",
        "lbl-state": "ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ",
        "lbl-occupation": "ಉದ್ಯೋಗ / ವೃತ್ತಿ",
        "lbl-income": "ವಾರ್ಷಿಕ ಕೌಟುಂಬಿಕ ಆದಾಯ (₹)",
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
        "txt-chat-bot-title": "ಯೋಜನಾ ಸಹಾಯಕ (AI)",
        "txt-chat-welcome": "ನಮಸ್ತೆ! ನಾನು ನಿಮ್ಮ AI ಯೋಜನಾ ಸಹಾಯಕ. ನೀವು ನನ್ನ ಬಳಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತೆಲುಗು ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಬಹುದು.",
        "chat-input-placeholder": "ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ...",
        "select-gender-prompt": "ಲಿಂಗವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
        "select-state-prompt": "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ"
    }
}

# Initialize session states
if 'received_records' not in st.session_state:
    st.session_state.received_records = []
if 'ai_results' not in st.session_state:
    st.session_state.ai_results = None
if 'chat_history' not in st.session_state:
    st.session_state.chat_history = []
if 'voice_text' not in st.session_state:
    st.session_state.voice_text = {}

# Custom CSS for Glassmorphism and Styling
st.markdown("""
<style>
    /* Styling variables */
    :root {
        --primary: #3b82f6;
        --accent: #a855f7;
        --card-bg: rgba(13, 18, 38, 0.45);
        --card-border: rgba(255, 255, 255, 0.08);
        --text-color: #f1f3f9;
    }
    
    /* Dynamic Glassmorphic Card class */
    .glass-card {
        background: rgba(255, 255, 255, 0.04);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 16px;
        padding: 20px;
        margin-bottom: 16px;
        transition: all 0.3s ease;
    }
    
    .glass-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(59, 130, 246, 0.15);
        border-color: rgba(59, 130, 246, 0.2);
    }
    
    .category-tag {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        padding: 4px 10px;
        border-radius: 20px;
        background: rgba(59, 130, 246, 0.15);
        color: #3b82f6;
        border: 1px solid rgba(59, 130, 246, 0.2);
        float: right;
    }
    
    .match-tag {
        font-size: 12px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 20px;
        background: rgba(16, 185, 129, 0.15);
        color: #10b981;
        border: 1px solid rgba(16, 185, 129, 0.2);
        display: inline-block;
        margin-top: 8px;
    }

    .main-title {
        font-size: 2.5rem;
        font-weight: 800;
        background: linear-gradient(to right, #ffffff, #3b82f6, #a855f7);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0px;
    }
</style>
""", unsafe_allow_html=True)

# Application Header & Sidebar Controls
st.sidebar.markdown("<h2 style='text-align: center;'>Settings</h2>", unsafe_allow_html=True)
lang_choice = st.sidebar.selectbox("Language / भाषा / భాష / ಭಾಷೆ", ["English", "Hindi", "Telugu", "Kannada"])
t = translations[lang_choice]

# Sidebar Logo / Title
st.sidebar.markdown(f"""
<div style='text-align: center; margin-top: 30px;'>
    <div style='background: linear-gradient(135deg, #3b82f6, #a855f7); width: 60px; height: 60px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; color: white; font-size: 30px; margin-bottom: 10px;'>
        🏛️
    </div>
    <h3>{t["txt-app-title"]}</h3>
    <p style='color: gray; font-size: 13px;'>{t["txt-app-subtitle"]}</p>
</div>
""", unsafe_allow_html=True)

# Main Title display
col_logo, col_titles = st.columns([1, 12])
with col_titles:
    st.markdown(f"<h1 class='main-title'>{t['txt-app-title']}</h1>", unsafe_allow_html=True)
    st.markdown(f"<p style='font-size: 15px; color: gray;'>{t['txt-app-subtitle']}</p>", unsafe_allow_html=True)

# Main Tabs Setup
tabs = st.tabs([t["txt-nav-all"], t["txt-nav-find"], t["txt-nav-received"]])

# ----------------- TAB 1: ALL SCHEMES -----------------
with tabs[0]:
    st.markdown(f"## {t['title-all-schemes']}")
    st.markdown(f"<p style='color: gray;'>{t['desc-all-schemes']}</p>", unsafe_allow_html=True)
    
    col_search, col_filter = st.columns([3, 1])
    with col_search:
        search_query = st.text_input("", placeholder=t["scheme-search-placeholder"], label_visibility="collapsed")
    with col_filter:
        categories = ["All", "Agriculture", "Housing & Infrastructure", "Education & Skill Development", "Healthcare & Wellness", "Girls Financial Support", "Pension & Social Security", "Fuel & Energy", "Business & Entrepreneurship", "Financial Services"]
        selected_cat = st.selectbox("Category Filter", categories, label_visibility="collapsed")

    # Filtered schemes directory logic
    filtered_schemes = local_schemes
    if search_query:
        filtered_schemes = [s for s in filtered_schemes if search_query.lower() in s["name"].lower() or search_query.lower() in s["details"].lower()]
    if selected_cat != "All":
        filtered_schemes = [s for s in filtered_schemes if selected_cat.lower() in s["category"].lower() or (selected_cat == "Girls Financial Support" and s["gender"].lower() == "female")]

    # Render Cards
    if not filtered_schemes:
        st.info("No schemes match your filter criteria.")
    else:
        for scheme in filtered_schemes:
            # Check received state
            is_received = any(rec['name'] == scheme['name'] for rec in st.session_state.received_records)
            
            with st.container():
                st.markdown(f"""
                <div class="glass-card">
                    <span class="category-tag">{scheme['category']}</span>
                    <h3 style="margin-top:0px; color:#fff;">{scheme['name']}</h3>
                    <p style="color:#d1d5db; font-size:14px;">{scheme['details']}</p>
                    <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; font-size:13px; margin: 10px 0;">
                        <strong>Eligibility:</strong> {scheme['age']} | {scheme['gender']} | {scheme['occupation']}<br/>
                        <strong>Income:</strong> {scheme['income']}
                    </div>
                    <p style="font-size:13px; color:#a0aec0; margin-bottom:15px;"><strong>Benefit:</strong> {scheme['benefit']}</p>
                </div>
                """, unsafe_allow_html=True)
                
                col_btn1, col_btn2 = st.columns([5, 1])
                with col_btn1:
                    st.markdown(f"<a href='{scheme['apply_link']}' target='_blank' style='text-decoration:none;'><button style='background-color:#3b82f6; border:none; color:white; padding:6px 16px; border-radius:6px; cursor:pointer; font-weight:600; font-size:13px;'>Apply / Official Website</button></a>", unsafe_allow_html=True)
                with col_btn2:
                    if is_received:
                        if st.button("✓ Received", key=f"rec_dir_done_{scheme['name']}", type="primary"):
                            st.session_state.received_records = [r for r in st.session_state.received_records if r['name'] != scheme['name']]
                            st.rerun()
                    else:
                        if st.button("Mark Received", key=f"rec_dir_add_{scheme['name']}"):
                            st.session_state.received_records.append({
                                "name": scheme["name"],
                                "date": datetime.today().strftime('%Y-%m-%d'),
                                "benefit": scheme["benefit"],
                                "notes": "Recorded via directory."
                            })
                            st.rerun()
                st.markdown("<hr style='border-color:rgba(255,255,255,0.05); margin-top:20px;'/>", unsafe_allow_html=True)

# ----------------- TAB 2: FIND SCHEMES -----------------
with tabs[1]:
    col_form, col_results = st.columns([1, 1.3])
    
    with col_form:
        st.markdown(f"### {t['title-eligibility-form']}")
        st.markdown(f"<p style='color: gray; font-size: 13px;'>{t['desc-eligibility-form']}</p>", unsafe_allow_html=True)
        
        # Add a Voice capture utility in sidebar or top of form
        st.markdown("**Voice Dictation Helper**")
        voice_input_html = """
        <div style="background:rgba(255,255,255,0.02); border:1px dashed rgba(255,255,255,0.1); border-radius:12px; padding:15px; text-align:center;">
            <button id="mic-btn" style="background:#a855f7; border:none; border-radius:50%; width:44px; height:44px; color:white; cursor:pointer; font-size:18px;">🎙️</button>
            <p id="mic-status" style="margin-top:8px; font-size:12px; color:gray;">Click to speak into Clipboard</p>
            <textarea id="mic-output" rows="2" style="width:100%; background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); border-radius:6px; color:white; padding:5px; font-size:13px; margin-top:8px;" placeholder="Spoken transcript will appear here..."></textarea>
            <script>
                const micBtn = document.getElementById('mic-btn');
                const micStatus = document.getElementById('mic-status');
                const micOutput = document.getElementById('mic-output');
                
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                if (!SpeechRecognition) {
                    micStatus.textContent = "Voice input not supported in this browser.";
                    micBtn.style.display = "none";
                } else {
                    let recognition = new SpeechRecognition();
                    recognition.continuous = false;
                    recognition.interimResults = false;
                    
                    micBtn.addEventListener('click', () => {
                        recognition.lang = 'en-IN'; // defaults to English
                        try {
                            recognition.start();
                            micStatus.textContent = "Listening... Speak clearly.";
                            micBtn.style.background = "#ef4444";
                        } catch(e) {
                            console.error(e);
                        }
                    });
                    
                    recognition.onresult = (event) => {
                        const txt = event.results[0][0].transcript;
                        micOutput.value = txt;
                        micStatus.textContent = "Click mic to speak again.";
                        micBtn.style.background = "#a855f7";
                        // Copy to clipboard
                        navigator.clipboard.writeText(txt);
                        micStatus.textContent = "Dictation copied to Clipboard! Paste in form below.";
                    };
                    
                    recognition.onerror = () => {
                        micStatus.textContent = "Error occurred. Try again.";
                        micBtn.style.background = "#a855f7";
                    };
                    
                    recognition.onend = () => {
                        micBtn.style.background = "#a855f7";
                    };
                }
            </script>
        </div>
        """
        st.components.v1.html(voice_input_html, height=180)
        
        # User input fields
        with st.form("match_form"):
            user_name = st.text_input(t["lbl-name"], value="Aarav Sharma")
            user_age = st.number_input(t["lbl-age"], min_value=1, max_value=110, value=28)
            user_gender = st.selectbox(t["lbl-gender"], ["Male", "Female", "Other", "All"])
            
            states_list = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"]
            user_state = st.selectbox(t["lbl-state"], states_list)
            
            user_occupation = st.text_input(t["lbl-occupation"], value="Farmer")
            user_income = st.number_input(t["lbl-income"], min_value=0, value=120000)
            
            submitted = st.form_submit_button(t["txt-btn-find"], type="primary")

        if submitted:
            # Query Groq
            with st.spinner(t["txt-analyzing"]):
                local_schemes_str = json.dumps(local_schemes, indent=2)
                prompt = f"""
Identify and suggest Indian government schemes for which the following citizen might be eligible.
Use the provided local database of schemes as a reference, but also feel free to add other well-known real national and state-specific schemes relevant to the user's state.

Citizen Profile:
- Name: {user_name}
- Age: {user_age} years
- Gender: {user_gender}
- State: {user_state}
- Occupation: {user_occupation}
- Annual Income: {user_income}

Local Scheme Database Reference:
{local_schemes_str}

Please return the results as a raw JSON array of objects. Do not include markdown code block formatting (like ```json or ```), do not include any introductory or concluding text. The response must be ONLY a valid JSON array of objects.

Each scheme object in the array must contain:
1. "name": The name of the scheme (Translated to {lang_choice})
2. "eligibility": Brief eligibility description (Translated to {lang_choice})
3. "benefits": Detailed benefits of the scheme (Translated to {lang_choice})
4. "process": Step-by-step application process (Translated to {lang_choice})
5. "apply_link": Official government URL or helper advice (e.g. "https://pmkisan.gov.in/" or "Apply via nearest Common Services Center (CSC)")
6. "match_score": A calculated eligibility match score between 0 and 100 based on their criteria.

Make sure to translate the contents (fields: name, eligibility, benefits, process) into the selected language: {lang_choice}. If the language is Hindi, Telugu, or Kannada write the translations in their respective native script (Devanagari, Telugu, or Kannada script).
"""
                try:
                    response = client.chat.completions.create(
                        model="llama-3.3-70b-versatile",
                        messages=[
                            {"role": "system", "content": "You are a helpful Indian government scheme advisor that outputs results strictly in JSON format. Do not wrap code in ```json or ``` blocks."},
                            {"role": "user", "content": prompt}
                        ],
                        temperature=0.2
                    )
                    
                    raw_result = response.choices[0].message.content.strip()
                    
                    # Cleanup formatting
                    if raw_result.startswith("```"):
                        lines = raw_result.split("\n")
                        if lines[0].startswith("```json") or lines[0].startswith("```"):
                            lines = lines[1:]
                        if lines[-1].strip() == "```":
                            lines = lines[:-1]
                        raw_result = "\n".join(lines).strip()
                        
                    st.session_state.ai_results = json.loads(raw_result)
                    st.session_state.current_profile_name = user_name
                except Exception as e:
                    st.error(f"Error querying AI matching: {e}")
                    st.session_state.ai_results = None

    with col_results:
        st.markdown(f"### {t['txt-matches-found']}")
        if st.session_state.ai_results is None:
            st.info(t["txt-ready-ai-desc"])
        else:
            # Display Match header
            st.success(f"{t['txt-matched-for']}: **{st.session_state.current_profile_name}**")
            
            # PDF Generation report buffer
            pdf_buffer = BytesIO()
            doc = SimpleDocTemplate(pdf_buffer, pagesize=letter)
            story = []
            styles = getSampleStyleSheet()
            
            # Custom styled title
            title_style = ParagraphStyle(
                'ReportTitle',
                parent=styles['Heading1'],
                fontSize=20,
                textColor=colors.HexColor('#2563eb'),
                spaceAfter=15
            )
            story.append(Paragraph("Indian Government Schemes Eligibility Report", title_style))
            story.append(Paragraph(f"Citizen Match Profile: {st.session_state.current_profile_name}", styles['Normal']))
            story.append(Spacer(1, 15))
            
            # Render match cards
            for idx, s in enumerate(st.session_state.ai_results):
                name = s.get("name", "Scheme")
                eligibility = s.get("eligibility", "N/A")
                benefits = s.get("benefits", "N/A")
                process = s.get("process", "N/A")
                score = s.get("match_score", 100)
                apply_link = s.get("apply_link", "N/A")
                
                # Check received state
                is_received = any(rec['name'].lower() == name.lower() for rec in st.session_state.received_records)
                
                st.markdown(f"""
                <div class="glass-card">
                    <span class="match-tag">{score}% Match</span>
                    <h4 style="margin-top:5px; color:#fff;">{name}</h4>
                    <p style="font-size:13.5px; color:#e2e8f0;"><strong>Eligibility:</strong> {eligibility}</p>
                    <p style="font-size:13.5px; color:#cbd5e1;"><strong>Benefits:</strong> {benefits}</p>
                    <p style="font-size:13px; color:#a0aec0;"><strong>Apply via:</strong> {process}</p>
                </div>
                """, unsafe_allow_html=True)
                
                # Inline action items
                c_a, c_b = st.columns([5, 2])
                with c_a:
                    st.markdown(f"<a href='{apply_link}' target='_blank' style='text-decoration:none;'><button style='background-color:#854d0e; border:none; color:white; padding:4px 12px; border-radius:4px; cursor:pointer; font-size:12px;'>Apply Link</button></a>", unsafe_allow_html=True)
                with c_b:
                    if is_received:
                        st.markdown("<span style='color:#10b981; font-weight:700; font-size:13px;'>✓ Added</span>", unsafe_allow_html=True)
                    else:
                        if st.button("Mark Received", key=f"rec_ai_add_{idx}_{name}"):
                            st.session_state.received_records.append({
                                "name": name,
                                "date": datetime.today().strftime('%Y-%m-%d'),
                                "benefit": benefits,
                                "notes": "AI Match Record."
                            })
                            st.rerun()
                st.markdown("<br/>", unsafe_allow_html=True)
                
                # Add to PDF elements
                story.append(Paragraph(f"<b>{idx+1}. {name}</b> ({score}% Match)", styles['Heading3']))
                story.append(Paragraph(f"<b>Eligibility:</b> {eligibility}", styles['Normal']))
                story.append(Paragraph(f"<b>Benefits:</b> {benefits}", styles['Normal']))
                story.append(Paragraph(f"<b>Process:</b> {process}", styles['Normal']))
                story.append(Spacer(1, 10))
            
            # Compile PDF
            doc.build(story)
            pdf_data = pdf_buffer.getvalue()
            
            st.download_button(
                label="📥 " + t["txt-download-pdf"],
                data=pdf_data,
                file_name=f"GovScheme_Report_{st.session_state.current_profile_name}.pdf",
                mime="application/pdf"
            )

# ----------------- TAB 3: RECEIVED TRACKER -----------------
with tabs[2]:
    st.markdown(f"## {t['title-received-schemes']}")
    st.markdown(f"<p style='color: gray;'>{t['desc-received-schemes']}</p>", unsafe_allow_html=True)
    
    col_add, col_list = st.columns([1, 1.5])
    
    with col_add:
        st.markdown(f"### {t['title-add-received']}")
        
        # Populate list of schemes for selection
        available_names = [s["name"] for s in local_schemes]
        selected_rec_name = st.selectbox(t["lbl-rec-name"], available_names)
        
        rec_date = st.date_input(t["lbl-rec-date"])
        rec_amount = st.text_input(t["lbl-rec-amount"], value="₹2,000 Cash")
        rec_notes = st.text_area(t["lbl-rec-notes"], placeholder="Enter application ID or remarks...")
        
        if st.button(t["txt-btn-add-received"], type="primary"):
            st.session_state.received_records.append({
                "name": selected_rec_name,
                "date": rec_date.strftime('%Y-%m-%d'),
                "benefit": rec_amount,
                "notes": rec_notes if rec_notes else "-"
            })
            st.success("Record added successfully!")
            st.rerun()

    with col_list:
        st.markdown(f"### {t['title-received-list']}")
        if st.button("🗑️ Clear All History"):
            st.session_state.received_records = []
            st.success("History cleared!")
            st.rerun()
            
        if not st.session_state.received_records:
            st.info(t["msg-no-records"])
        else:
            # Build and display table
            table_data = []
            for idx, record in enumerate(st.session_state.received_records):
                table_data.append({
                    "Index": idx + 1,
                    "Scheme": record["name"],
                    "Date": record["date"],
                    "Benefits": record["benefit"],
                    "Notes": record["notes"]
                })
            
            st.table(table_data)

# ----------------- CHATBOT (EXPANDABLE WIDGET) -----------------
st.markdown("<hr style='border-color:rgba(255,255,255,0.05); margin-top:40px;'/>", unsafe_allow_html=True)
with st.expander(f"💬 {t['txt-chat-bot-title']}", expanded=False):
    st.markdown(t["txt-chat-welcome"])
    
    # Message History Container
    for msg in st.session_state.chat_history:
        with st.chat_message(msg["role"]):
            st.markdown(msg["content"])
            
    # Send user query
    user_query = st.chat_input(t["chat-input-placeholder"])
    if user_query:
        # Display user query
        with st.chat_message("user"):
            st.markdown(user_query)
        st.session_state.chat_history.append({"role": "user", "content": user_query})
        
        # Build prompt messages
        chatbot_messages = [
            {"role": "system", "content": f"You are a friendly Indian Government Scheme assistant chatbot. Explain schemes clearly, guide the user on how to apply, and clarify questions. Output answers in {lang_choice}. If Hindi, Telugu, or Kannada use their native scripts (Devanagari, Telugu, or Kannada)."}
        ]
        
        for prev in st.session_state.chat_history[-6:]:
            chatbot_messages.append({"role": prev["role"], "content": prev["content"]})
            
        with st.spinner("Sahayak is typing..."):
            try:
                chat_response = client.chat.completions.create(
                    model="llama-3.3-70b-versatile",
                    messages=chatbot_messages,
                    temperature=0.7,
                    max_tokens=600
                )
                bot_reply = chat_response.choices[0].message.content.strip()
                
                with st.chat_message("assistant"):
                    st.markdown(bot_reply)
                st.session_state.chat_history.append({"role": "assistant", "content": bot_reply})
                st.rerun()
            except Exception as e:
                st.error(f"Chatbot failed: {e}")

# Quick Link Badges Footer
st.markdown("<br/>", unsafe_allow_html=True)
st.markdown(f"<h4 style='text-align:center;'>{t['txt-official-portals']}</h4>", unsafe_allow_html=True)
cols_links = st.columns(5)
with cols_links[0]:
    st.markdown("<a href='https://www.india.gov.in/' target='_blank' style='text-decoration:none;'><div style='background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); padding:8px; border-radius:30px; text-align:center; color:white; font-size:12px;'>National Portal</div></a>", unsafe_allow_html=True)
with cols_links[1]:
    st.markdown("<a href='https://www.myscheme.gov.in/' target='_blank' style='text-decoration:none;'><div style='background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); padding:8px; border-radius:30px; text-align:center; color:white; font-size:12px;'>myScheme Portal</div></a>", unsafe_allow_html=True)
with cols_links[2]:
    st.markdown("<a href='https://www.nvsp.in/' target='_blank' style='text-decoration:none;'><div style='background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); padding:8px; border-radius:30px; text-align:center; color:white; font-size:12px;'>NVSP Portal</div></a>", unsafe_allow_html=True)
with cols_links[3]:
    st.markdown("<a href='https://uidai.gov.in/' target='_blank' style='text-decoration:none;'><div style='background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); padding:8px; border-radius:30px; text-align:center; color:white; font-size:12px;'>UIDAI (Aadhaar)</div></a>", unsafe_allow_html=True)
with cols_links[4]:
    st.markdown("<a href='https://digilocker.gov.in/' target='_blank' style='text-decoration:none;'><div style='background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); padding:8px; border-radius:30px; text-align:center; color:white; font-size:12px;'>DigiLocker</div></a>", unsafe_allow_html=True)

# Footer Disclaimer
st.markdown("<hr style='border-color:rgba(255,255,255,0.05); margin-top:20px;'/>", unsafe_allow_html=True)
st.markdown(f"<p style='text-align:center; color:gray; font-size:11px;'>&copy; 2026 GovScheme Finder. Built with Groq Llama-3.3 for educational portfolios. Always double-check eligibility with official portals.</p>", unsafe_allow_html=True)
