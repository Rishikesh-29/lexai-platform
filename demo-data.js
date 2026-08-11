// LexAI Mock Legal Database and Simulated AI Responses
const LexAIData = {
  // Document profiles for the dashboard and results pages
  documents: [
    {
      id: "DOC-2026-001",
      name: "Commercial_Lease_Agreement_Indiranagar.pdf",
      type: "PDF",
      size: "2.4 MB",
      uploadedAt: "Aug 06, 2026, 14:22",
      status: "Processed",
      riskScore: 35,
      riskLevel: "Medium Risk",
      confidenceScore: 97,
      applicableLaws: ["Transfer of Property Act, 1882", "Indian Stamp Act, 1899", "Karnataka Rent Control Act, 1999"],
      summary: "This Commercial Lease Agreement is executed between Bangalore Retail Ventures Pvt. Ltd. (Lessor) and TechPulse Solutions India Pvt. Ltd. (Lessee) for a commercial space of 4,500 sq. ft. in Indiranagar, Bangalore. The lease is for a lock-in period of 36 months, with a security deposit of 6 months' rent and an annual rent escalation of 8%. The agreement contains strict terms on subletting, restoration liabilities, and indemnification caps.",
      clauses: [
        {
          id: "C-01",
          title: "Rent & Escalation (Clause 4.2)",
          text: "The Monthly Rent shall escalate at a compounded rate of 8% per annum at the end of each twelve (12) month period from the Lease Commencement Date. Delay in payment of rent beyond the 5th of each month shall attract a penal interest of 18% per annum calculated on a daily basis.",
          risk: "Low",
          comment: "Standard rate in commercial leases in Bangalore, but the 18% daily penal interest is on the higher side."
        },
        {
          id: "C-02",
          title: "Limitation of Liability & Indemnity (Clause 9.1)",
          text: "Notwithstanding anything to the contrary, the Lessee shall indemnify, defend, and hold harmless the Lessor from all claims, damages, liabilities, and expenses arising out of Lessee's operations. The Lessee's total aggregate liability under this agreement, excluding rent and utility payments, shall not exceed twelve (12) months of rent, regardless of the nature of the claim.",
          risk: "Medium",
          comment: "The cap on Lessee liability is helpful for the tenant, but the broad indemnity clause without reciprocal Lessor indemnity leaves the Lessee vulnerable to operational liabilities."
        },
        {
          id: "C-03",
          title: "Subletting & Assignment (Clause 6.3)",
          text: "The Lessee shall not assign, sublet, or transfer the Demised Premises or any part thereof to any third party without the prior written consent of the Lessor, which consent may be withheld by the Lessor at its sole and absolute discretion.",
          risk: "High",
          comment: "Absolute veto power over subletting restricts business flexibility (e.g., in case of corporate restructuring or group company sharing)."
        },
        {
          id: "C-04",
          title: "Lock-in Period & Termination (Clause 12.2)",
          text: "Both Parties agree to a mandatory lock-in period of thirty-six (36) months during which neither Party can terminate this lease. Termination by the Lessee during this lock-in period shall result in forfeiture of the entire Security Deposit and acceleration of all remaining rent payments for the unexpired lock-in period.",
          risk: "High",
          comment: "Highly penal. Accelerating remaining rent upon early termination is considered a severe financial risk for the lessee."
        },
        {
          id: "C-05",
          title: "Dispute Resolution & Governing Law (Clause 14.7)",
          text: "This Agreement shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with this lease shall be referred to arbitration in Bangalore, conducted by a sole arbitrator appointed mutually, in accordance with the Arbitration and Conciliation Act, 1996.",
          risk: "Low",
          comment: "Standard Indian legal clause, providing a balanced mutual arbitration framework."
        }
      ],
      rights: [
        "**Right of Quiet Enjoyment**: Section 108(q) of the Transfer of Property Act guarantees peaceful occupancy of the premises without interference from the lessor, provided rent is paid timely.",
        "**Right to Fit-out Period**: 45 days of rent-free period allocated for interior decoration and office setup.",
        "**Right to Refund of Security Deposit**: Guarantee of full deposit refund within 7 working days of handing over possession, subject to reasonable wear and tear."
      ],
      obligations: [
        "**Utility Payments**: Tenant is obligated to pay electricity, water, and broadband charges directly to service providers.",
        "**Premises Maintenance**: Lessee must maintain the interiors in good, clean, and tenantable condition.",
        "**Restoration to Original State**: On expiration, lessee must restore the premises to its original condition, excluding normal wear and tear."
      ],
      riskAssessment: {
        score: 35,
        rating: "Medium Risk",
        breakdown: [
          { category: "Financial Liability", score: 65, color: "#ef4444" },
          { category: "Operational Control", score: 40, color: "#f59e0b" },
          { category: "Regulatory Compliance", score: 15, color: "#10b981" },
          { category: "Dispute & Jurisdiction", score: 20, color: "#10b981" }
        ],
        actions: [
          "Renegotiate Clause 12.2 to remove accelerated rent penalty, capping liability to forfeiture of security deposit only.",
          "Add a clause allowing subletting/assignment specifically to affiliates or group companies without requiring consent.",
          "Ensure the Lease is registered under the Registration Act, 1908 and stamp duty of 1% is paid to ensure admissibility in court."
        ]
      }
    },
    {
      id: "DOC-2026-002",
      name: "Mutual_Non_Disclosure_Agreement_TechCorp.docx",
      type: "DOCX",
      size: "450 KB",
      uploadedAt: "Aug 05, 2026, 11:05",
      status: "Processed",
      riskScore: 18,
      riskLevel: "Low Risk",
      confidenceScore: 99,
      applicableLaws: ["Indian Contract Act, 1872", "Information Technology Act, 2000"],
      summary: "A standard mutual NDA between TechCorp Systems and legal advisors for securing confidential business plans, source codes, and customer datasets. Features a 5-year confidentiality term and specific exclusions for public information.",
      clauses: [
        {
          id: "C2-01",
          title: "Definition of Confidential Information",
          text: "Confidential Information includes all technical, business, financial or marketing plans shared in writing, orally or via digital access, clearly marked as confidential.",
          risk: "Low",
          comment: "Sufficiently covers all digital and physical formats."
        }
      ],
      rights: ["Right to demand deletion of information upon termination."],
      obligations: ["Must implement commercial-grade encryption safeguards for shared files."],
      riskAssessment: {
        score: 18,
        rating: "Low Risk",
        breakdown: [],
        actions: ["Standard NDA, fit to sign. Securely execute digital signatures."]
      }
    },
    {
      id: "DOC-2026-003",
      name: "Vendor_SLA_CloudOps_International.pdf",
      type: "PDF",
      size: "1.8 MB",
      uploadedAt: "Aug 02, 2026, 09:15",
      status: "Processed",
      riskScore: 58,
      riskLevel: "High Risk",
      confidenceScore: 95,
      applicableLaws: ["Indian Contract Act, 1872", "IT Act, 2000"],
      summary: "This Service Level Agreement governs cloud hosting provisioning by CloudOps International. It guarantees a 99.9% uptime but limits customer remedies exclusively to cloud credits, excluding any consequential or business interruption damages.",
      clauses: [
        {
          id: "C3-01",
          title: "Exclusion of Consequential Damages",
          text: "In no event shall CloudOps be liable for any lost profits, lost data, business interruption, or indirect damages, even if advised of the possibility of such damages.",
          risk: "High",
          comment: "Severely limits user's legal rights if cloud outage causes actual business shut downs or data loss."
        }
      ],
      rights: ["Right to receive service credits for outages over 45 continuous minutes."],
      obligations: ["Lessee must maintain backups independently of the CloudOps infrastructure."],
      riskAssessment: {
        score: 58,
        rating: "High Risk",
        breakdown: [],
        actions: ["Renegotiate SLA to include direct damage compensation in case of gross negligence."]
      }
    }
  ],

  // Indian Languages translations for the active Lease Summary
  translations: {
    en: "This Commercial Lease Agreement is executed between Bangalore Retail Ventures Pvt. Ltd. (Lessor) and TechPulse Solutions India Pvt. Ltd. (Lessee) for a commercial space of 4,500 sq. ft. in Indiranagar, Bangalore. The lease is for a lock-in period of 36 months, with a security deposit of 6 months' rent and an annual rent escalation of 8%.",
    
    hi: "यह व्यावसायिक पट्टा समझौता बेंगलुरु रिटेल वेंचर्स प्राइवेट लिमिटेड (पट्टादाता) और टेकपल्स सॉल्यूशंस इंडिया प्राइवेट लिमिटेड (पट्टेदार) के बीच इंदिरा नगर, बेंगलुरु में 4,500 वर्ग फीट के व्यावसायिक स्थान के लिए निष्पादित किया गया है। यह पट्टा 36 महीने की अनिवार्य लॉक-इन अवधि के लिए है, जिसमें 6 महीने के किराए के बराबर सुरक्षा जमा और 8% वार्षिक किराया वृद्धि शामिल है।",
    
    ta: "இந்த வணிக குத்தகை ஒப்பந்தம் பெங்களூரு ரீடெய்ல் வென்ச்சர்ஸ் பிரைவேட் லிமிடெட் (குத்தகைக்கு விடுவோர்) மற்றும் டெக்பல்ஸ் சொல்யூஷன்ஸ் இந்தியா பிரைவேட் லிமிடெட் (குத்தகைதாரர்) ஆகியவற்றுக்கு இடையே பெங்களூரு இந்திராநகரில் உள்ள 4,500 சதுர அடி வணிக இடத்திற்காக கையெழுத்திடப்பட்டுள்ளது. இந்த குத்தகை 36 மாதங்கள் லாக்-இன் காலத்திற்கு உட்பட்டது, 6 மாத வாடகை பாதுகாப்பு வைப்புத்தொகையாகவும், ஆண்டுக்கு 8% வாடகை உயர்வும் கொண்டது.",
    
    te: "ఈ వాణిజ్య లీజు ఒప్పందం బెంగళూరు రిటైల్ వెంచర్స్ ప్రైవేట్ లిమిటెడ్ (లెస్సార్) మరియు టెక్‌పల్స్ సొల్యూషన్స్ ఇండియా ప్రైవేట్ లిమిటెడ్ (లెస్సీ) మధ్య బెంగళూరులోని ఇందిరానగర్‌లో గల 4,500 చదరపు అడుగుల వాణిజ్య స్థలం కోసం కుదుర్చుకోబడింది. ఈ లీజు 36 నెలల లాక్-ఇన్ కాలానికి చెల్లుతుంది, దీనికి 6 నెలల అద్దె సెక్యూరిటీ డిపాజిట్‌గా మరియు వార్షికంగా 8% అద్దె పెరుగుదల ఉంటుంది.",
    
    kn: "ಈ ವಾಣಿಜ್ಯ ಗುತ್ತಿಗೆ ಒಪ್ಪಂದವನ್ನು ಬೆಂಗಳೂರು ರಿಟೇಲ್ ವೆಂಚರ್ಸ್ ಪ್ರೈವೇಟ್ লিমিটেড (ಲಾಯರ್) ಮತ್ತು ಟೆಕ್‌ಪಲ್ಸ್ ಸೊಲ್ಯೂಷನ್ಸ್ ఇండియా প্ৰাইವೇট লিমিটেড (ಲೈಸಿ) ನಡುವೆ ಬೆಂಗಳೂರಿನ ಇಂದಿರಾನಗರದಲ್ಲಿರುವ 4,500 ಚದর ಅಡಿ ವಾಣಿಜ್ಯ ಸ್ಥಳಕ್ಕಾಗಿ ಮಾಡಿಕೊಳ್ಳಲಾಗಿದೆ. ಈ ಗುತ್ತಿಗೆಯ ಅವಧಿ 36 ತಿಂಗಳ ಲಾಕ್-ಇನ್ ಆಗಿದ್ದು, 6 ತಿಂಗಳ ಬಾಡಿಗೆಯನ್ನು ಭದ್ರತಾ ಠೇವಣಿಯಾಗಿ ಇಡಲಾಗುವುದು ಮತ್ತು ವಾರ್ಷಿಕ 8% ಬಾಡಿಗೆ ಏರಿಕೆ ಇರುತ್ತದೆ.",
    
    ml: "ബാംഗ്ലൂർ റീട്ടെയിൽ വെഞ്ചേഴ്സ് പ്രൈവറ്റ് ലിമിറ്റഡും (ലെസ്സർ) ടെക്പൾസ് സൊല്യൂഷൻസ് ഇന്ത്യ പ്രൈവറ്റ് ലിമിറ്റഡും (ലെസ്സീ) തമ്മിൽ ബാംഗ്ലൂർ ഇന്ദിരാനഗറിലുള്ള 4,500 ചതുരശ്ര അടി വാണിജ്യ സ്ഥലത്തിനായി ഈ വാണിജ്യ ലീസ് കരാർ ഒപ്പിട്ടിരിക്കുന്നു. 36 മാസത്തെ ലോക്ക്-ഇൻ കാലയളവിലേക്കാണ് ഈ ലീസ്, കൂടാതെ 6 മാസത്തെ വാടക സുരക്ഷാ നിക്ഷേപമായും പ്രതിവർഷം 8% വാടക വർദ്ധനവുമുണ്ട്.",
    
    mr: "हा व्यावसायिक भाडेपट्टा करार बंगलोर रिटेल व्हेंचर्स प्रा. लि. (मालक) आणि टेकपल्स सोल्यूशन्स इंडिया प्रा. लि. (भाडेकरू) यांच्यात बंगलोरमधील इंदिरा नगर येथील ४,५०० चौ. फूट व्यावसायिक जागेसाठी करण्यात आला आहे. हा भाडेपट्टा ३६ महिन्यांच्या लॉक-इन कालावधीसाठी असून, ६ महिन्यांचे भाडे सुरक्षा ठेव म्हणून ठेवले जाईल आणि दरवर्षी ८% भाडे वाढेल.",
    
    gu: "આ વ્યાવસાયિક લીઝ કરાર બેંગલોર રીટેલ વેન્ચર્સ પ્રાઇવેટ લિમિટેડ (લેસર) અને ટેકપલ્સ સોલ્યુશन्स ઇન્ડિયા પ્રાઇવેટ લિમિટેડ (લેસી) વચ્ચે બેંગલોરના ઇન્દિરાનગરમાં આવેલી 4,500 ચોરસ ફૂટની વ્યાવસાયિક જગ્યા માટે કરવામાં આવ્યો છે. આ લીઝ 36 મહિનાના લોક-ઇન સમયગાળા માટે છે, જેમાં 6 મહિનાનું ભાડું સિક્યોરિટી డిપોઝિટ તરીકે અને 8% વાર્ષিক ભાડા વધારો નક્કી છે.",
    
    bn: "এই বাণিজ্যিক লিজ চুক্তিটি ব্যাঙ্গালোর রিটেইল ভেঞ্চারস প্রাইভেট লিমিটেড (ইজারাদাতা) এবং টেকপালস সলিউশনস ইন্ডিয়া প্রাইভেট লিমিটেড (ইজারাদার)-এর মধ্যে ব্যাঙ্গালোরের ইন্দিরানগরে ৪,৫০০ বর্গফুটের বাণিজ্যিক স্থানের জন্য সম্পাদিত হয়েছে। এই লিজের লক-ইন মেয়াদ ৩৬ মাস, যেখানে ৬ মাসের ভাড়া নিরাপত্তা আমানত হিসেবে থাকবে এবং বার্ষিক ৮% ভাড়া বৃদ্ধি পাবে।",
    
    pa: "ਇਹ ਵਪਾਰਕ ਕਿਰਾਇਆ ਇਕਰਾਰਨਾਮਾ ਬੈਂਗਲੁਰੂ ਰਿਟੇਲ ਵੈਂਚਰਸ ਪ੍ਰਾਈਵੇਟ ਲਿਮਟਿਡ (ਮਾਲਕ) ਅਤੇ ਟੈਕਪਲਸ ਸੋਲਿਊਸ਼ਨਜ਼ ਇੰਡੀਆ ਪ੍ਰਾਈਵੇਟ ਲਿਮਟਿਡ (ਕਿਰਾਏਦਾਰ) ਵਿਚਕਾਰ ਬੈਂਗਲੁਰੂ ਦੇ ਇੰਦਰਾ ਨਗਰ ਵਿੱਚ 4,500 ਵਰਗ ਫੁੱਟ ਵਪਾਰਕ ਜਗ੍ਹਾ ਲਈ ਕੀਤਾ ਗਿਆ ਹੈ। ਇਹ ਲੀਜ਼ 36 ਮਹੀਨਿਆਂ ਦੇ ਲਾਕ-ਇਨ ਸਮੇਂ ਲਈ ਹੈ, ਜਿਸ ਵਿੱਚ 6 ਮਹੀਨਿਆਂ ਦਾ ਕਿਰਾਇਆ ਸੁਰੱਖਿਆ ਜਮ੍ਹਾ ਵਜੋਂ ਅਤੇ 8% ਸਾਲਾਨਾ ਕਿਰਾਇਆ ਵਾਧਾ ਸ਼ਾਮਲ ਹੈ।",
    
    or: "ଏହି ବ୍ୟାବସାୟିକ ଲିଜ୍ ଚୁକ୍ତିପତ୍ର ବାଙ୍ଗାଲୋର ରିଟେଲ ଭେଞ୍ଚର୍ସ ପ୍ରାଇଭେଟ ଲିମିଟେଡ୍ (ଲିଜ୍ ଦାତା) ଏବଂ ଟେକପଲ୍ସ ସଲ୍ୟୁସନସ ଇଣ୍ଡିଆ ପ୍ରାଇଭେଟ ଲିମିଟେଡ୍ (ଲିଜ୍ ଗ୍ରହିତା) ମଧ୍ୟରେ ବାଙ୍ଗାଲୋରର ଇନ୍ଦିରାନଗର ଠାରେ ୪,୫୦0 ବର୍ଗଫୁଟର ଏକ ବ୍ୟାବସାୟିକ ସ୍ଥାନ ପାଇଁ ସ୍ୱାକ୍ଷରିତ ହୋଇଛି। ଏହି ଲିଜ୍ ୩୬ ମାସର ଲକ୍-ଇନ୍ ଅବଧି ବିଶିษฐ, ଯେଉଁଥିରେ ୬ ମାସର ଭଡ଼ା ସୁରକ୍ଷା ଜମା ଏବଂ ବାର୍ଷିକ ୮% ଭଡ଼ା ବୃଦ୍ଧି ହେବ।",
    
    as: "এই বাণিজ্যিক লীজ চুক্তিখন বেংগালুৰু ৰিটেইল ভেঞ্চাৰ্ছ প্ৰাইভেট লিমিটেড (লীজদাতা) আৰু টেকপালচ ছলিউচনচ ইণ্ডিয়া প্ৰাইভেট লিমিটেড (লীজধৰক)ৰ মাজত বেংগালুৰুৰ ইন্দিৰানগৰৰ ৪,৫০০ বৰ্গফুটৰ বাণিজ্যিক স্থানৰ বাবে স্বাক্ষৰ কৰা হৈছে। এই লীজৰ লক-ইন সময়সীমা ৩৬ মাহ, য’ত ৬ মাহৰ ভাড়া নিৰাপত্তা আমানত হিচাপে আৰু বাৰ্ষিক ৮% ভাড়া বৃদ্ধি অন্তৰ্ভুক্ত হৈছে।",
    
    ur: "یہ تجارتی لیز کا معاہدہ بنگلور ریٹیل وینچرز پرائیویٹ لمیٹڈ (موجر) اور ٹیک پلس سلوشنز انڈیا پرائیویٹ لمیٹڈ (مستاجر) کے درمیان اندرا نگر، بنگلور میں 4,500 مربع فٹ تجارتی جگہ کے لیے طے پایا ہے۔ یہ لیز 36 ماہ کے لازمی لاک ان پیریڈ کے لیے ہے، جس میں 6 ماہ کا کرایہ بطور سیکیورٹی ڈپازٹ اور 8 فیصد سالانہ کرایہ میں اضافہ شامل ہے۔"
  },

  // Interactive chatbot responses based on document content queries
  chatbotQA: [
    {
      keywords: ["termination", "convenience", "cancel", "terminate", "exit", "lock-in"],
      answer: "According to **Clause 12.2 (Lock-in Period & Termination)**, both parties are bound by a mandatory **36-month lock-in period**. If you (the Lessee) terminate the agreement early during this period, you will **forfeit your 6-month security deposit** and become liable to pay all **remaining accelerated rent** for the rest of the 36 months.",
      citation: "Lease Agreement, Page 11, Clause 12.2: 'Termination by the Lessee during this lock-in period shall result in forfeiture of the entire Security Deposit and acceleration of all remaining rent...'"
    },
    {
      keywords: ["liability", "indemnity", "limit", "cap", "sue", "indemnify"],
      answer: "Under **Clause 9.1 (Limitation of Liability & Indemnity)**, the Lessee's aggregate liability is capped at **twelve (12) months of rent** (excluding utilities and actual rent due). However, the indemnity obligation is one-sided; the Lessee must defend and hold harmless the Lessor from all operational claims, without a matching indemnity from the Lessor.",
      citation: "Lease Agreement, Page 8, Clause 9.1: 'The Lessee's total aggregate liability under this agreement... shall not exceed twelve (12) months of rent... Lessee shall indemnify, defend, and hold harmless the Lessor...'"
    },
    {
      keywords: ["rent", "escalation", "increase", "pay", "fee", "interest", "penal"],
      answer: "According to **Clause 4.2**, the rent increases by **8% annually**, compounded. Rents must be paid by the 5th of each month; failure to do so triggers a steep **penal interest of 18% per annum** calculated on a daily basis.",
      citation: "Lease Agreement, Page 3, Clause 4.2: 'The Monthly Rent shall escalate at a compounded rate of 8% per annum... Delay in payment... shall attract a penal interest of 18%...'"
    },
    {
      keywords: ["law", "applicable", "jurisdiction", "arbitration", "court", "governing"],
      answer: "The agreement is governed by the laws of **India**. Any dispute arising from this lease will be resolved via **mutual arbitration in Bangalore** before a single arbitrator, in accordance with the **Arbitration and Conciliation Act, 1996**.",
      citation: "Lease Agreement, Page 14, Clause 14.7: 'This Agreement shall be governed by and construed in accordance with the laws of India... arbitration in Bangalore...'"
    },
    {
      keywords: ["rights", "tenant", "lessee"],
      answer: "The Lessee holds three key rights under this lease and Indian law:\n1. **Quiet Enjoyment** (Section 108(q), Transfer of Property Act) – peaceful occupancy without Lessor interference.\n2. **45-day Fit-out Period** – rent-free interval for office setup.\n3. **Deposit Refund** – right to retrieve the 6-month security deposit within 7 days of handing over vacancy.",
      citation: "Transfer of Property Act, 1882, Section 108 & Lease Agreement, Page 5, Clause 5.1"
    },
    {
      keywords: ["risk", "danger", "risky", "concerns", "obligations"],
      answer: "LexAI has identified **two high-risk areas** in this contract:\n1. **Clause 12.2 (Termination Penalty)**: Forfeiting deposit AND paying accelerated rent for the remaining lock-in period is highly punitive.\n2. **Clause 6.3 (Absolute Subletting Restriction)**: Subletting requires written consent which the Lessor can withhold at 'absolute discretion', blocking flexibility.",
      citation: "LexAI Risk Assessment Engine, Analysis Report DOC-2026-001"
    }
  ],

  // Security configuration and logs
  securityLogs: [
    { ip: "192.168.1.45", location: "Bangalore, India", time: "Aug 06, 2026, 19:22", device: "Chrome 124.0 (Windows 11)", status: "Active" },
    { ip: "103.45.201.12", location: "Mumbai, India", time: "Aug 05, 2026, 08:14", device: "Safari Mobile (iOS 17.5)", status: "Expired" },
    { ip: "192.168.1.45", location: "Bangalore, India", time: "Aug 04, 2026, 11:30", device: "Chrome 124.0 (Windows 11)", status: "Expired" },
    { ip: "185.220.101.5", location: "Frankfurt, Germany", time: "Jul 28, 2026, 23:45", device: "Firefox 120.0 (Linux)", status: "Blocked (Suspicious IP)", isAlert: true }
  ],
  
  // Image verification datasets
  imageVerification: {
    authentic: {
      score: 98,
      aiPercentage: 2,
      manipulationPercentage: 1.5,
      status: "VERIFIED GENUINE",
      description: "The submitted legal document shows consistent paper fiber matrix, uniform ink bleeding patterns, valid government seal parameters, and metadata confirming standard digital scanner outputs.",
      heatmapOverlay: false
    },
    manipulated: {
      score: 14,
      aiPercentage: 88,
      manipulationPercentage: 94,
      status: "DEEPFAKE / FAKE DOCUMENT DETECTED",
      description: "Critical alterations detected. The stamp paper serial number exhibits digitally spliced anti-aliasing edges. Government hologram displays high noise variance, indicative of GAN (Generative Adversarial Network) generation. Expiration date was digitally modified from '2024' to '2026'.",
      heatmapOverlay: true
    }
  }
};

// Export to window object for frontend consumption
if (typeof window !== "undefined") {
  window.LexAIData = LexAIData;
}
