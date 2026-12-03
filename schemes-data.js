// NammaGuide Central Verified Schemes Database
// Pointing to local real .jpg photographs inside the /images/ folder

const NAMMAGUIDE_SCHEMES = [
    // --- EDUCATION & YOUTH ---
    {
        id: "pudhumai-penn",
        name: "Pudhumai Penn Scheme (Moovalur Ramamirtham Ammaiyar Higher Education Assurance)",
        tamilName: "புதுமைப் பெண் திட்டம்",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students", "women"],
        symbol: "👩‍🎓",
        department: "Social Welfare and Women Empowerment Department",
        mode: "Online via College Nodal Officer",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/pudhumai-penn.jpg",
            caption: "Higher Education Assurance for Girl Students in Tamil Nadu"
        },
        shortDesc: "Monthly ₹1,000 higher education assistance for girl students who studied in Tamil Nadu Government / aided schools.",
        subtitle: "Monthly financial assistance of ₹1,000 for girl students who studied government / government-aided schools.",
        description: "The Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme (Pudhumai Penn) encourages girl students from government and eligible government-aided schools in Tamil Nadu to pursue undergraduate degrees, diplomas, or ITI courses without dropping out.",
        eligibility: "Girl students who studied from Class 6 to Class 12 in Tamil Nadu Government schools (and eligible government-aided Tamil-medium schools as notified) and are enrolled in recognized higher education institutions.",
        benefits: "Monthly financial assistance of ₹1,000 credited directly to the student's bank account until completion of the recognized undergraduate/diploma course.",
        documents: [
            "EMIS ID and Class 6 to 12 Government / Aided School study verification",
            "College / Polytechnic / ITI Admission & Bonafide Certificate",
            "Class 10 and Class 12 Mark Sheets",
            "Student's active individual bank account passbook (DBT-enabled)"
        ],
        application: "Apply through the Pudhumai Penn nodal officer at your college/institution, who verifies your school EMIS records online.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "women girls student higher education college monthly 1000 pudhumai penn"
    },
    {
        id: "tamil-pudhalvan",
        name: "Tamil Pudhalvan Scheme",
        tamilName: "தமிழ்ப் புதல்வன் திட்டம்",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students"],
        symbol: "🎓",
        department: "Social Welfare & Higher Education Departments, Govt. of Tamil Nadu",
        mode: "Online via College Nodal Officer",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/tamil-pudhalvan.jpg",
            caption: "Higher Education Financial Support for Boy Students in Tamil Nadu"
        },
        shortDesc: "Monthly ₹1,000 higher education support for boy students from government / government-aided schools.",
        subtitle: "Monthly financial assistance of ₹1,000 for boy students from government / government-aided schools pursuing higher education.",
        description: "Launched by the Government of Tamil Nadu on the model of Pudhumai Penn, the Tamil Pudhalvan scheme supports boy students who completed schooling in government and eligible government-aided schools to pursue college, diploma, or vocational higher education.",
        eligibility: "Boy students who studied from Class 6 to Class 12 in Tamil Nadu Government schools (and eligible government-aided Tamil-medium schools as per government orders) and joined recognized higher education courses.",
        benefits: "Monthly assistance of ₹1,000 transferred directly into the student's bank account to help meet books, stationery, and educational expenses.",
        documents: [
            "School EMIS number and Class 6 to 12 study verification",
            "Higher Education Institution Admission & Bonafide Certificate",
            "Class 10 and Class 12 Mark Sheets",
            "Active individual bank account details in the student's name"
        ],
        application: "Contact your college's Tamil Pudhalvan / scholarship nodal officer to verify your EMIS records and submit the online application.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "boys students higher education college 1000 tamil pudhalvan"
    },
    {
        id: "naan-mudhalvan",
        name: "Naan Mudhalvan Scheme (Skill & Career Development)",
        tamilName: "நான் முதல்வன் திட்டம்",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students", "workers"],
        symbol: "🚀",
        department: "Tamil Nadu Skill Development Corporation (TNSDC)",
        mode: "Online via Naan Mudhalvan Portal & Colleges",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/naan-mudhalvan.jpg",
            caption: "Industry Skill Training & Career Readiness for Tamil Nadu Students"
        },
        shortDesc: "Industry-aligned skill training, coding, language, and placement readiness courses for Tamil Nadu college & school students.",
        subtitle: "State-wide skill development, career guidance, and employability platform for youth and college students.",
        description: "Naan Mudhalvan is Tamil Nadu's flagship skill development initiative bridging the gap between academic curricula and industry requirements through certified training in emerging technologies, soft skills, and competitive exam guidance.",
        eligibility: "Students studying in government and government-aided schools, arts & science colleges, engineering colleges, and polytechnics across Tamil Nadu.",
        benefits: "Free or subsidized industry-certified courses, career counselling, hackathon opportunities, and placement drives.",
        documents: [
            "College / School Student ID or UMIS / EMIS registration number",
            "Basic academic enrollment details verified by institution",
            "Active email ID and mobile number for portal login"
        ],
        application: "Register through your college's Naan Mudhalvan coordinator or directly on the official Naan Mudhalvan portal.",
        officialUrl: "https://www.naanmudhalvan.tn.gov.in/",
        searchKeywords: "skill training jobs placement college students engineering coding naan mudhalvan"
    },
    {
        id: "post-matric-scholarship",
        name: "Post-Matric Scholarship",
        tamilName: "மேற்படிப்பு உதவித்தொகைத் திட்டம் (Post-Matric)",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu & Central",
        beneficiaries: ["students"],
        symbol: "🎓",
        department: "BC, MBC & Minorities Welfare / Adi Dravidar Welfare",
        mode: "Online via State Scholarship Portal (SSP)",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/scholarship-college.jpg",
            caption: "Post-Matric Higher Education & Research Scholarship in Tamil Nadu"
        },
        shortDesc: "Scholarship support for studies from Class 11 through undergraduate, postgraduate, and research levels.",
        subtitle: "Financial assistance for higher studies from Class 11 through college and research levels.",
        description: "A core scholarship programme covering studies from Class 11 (Higher Secondary) up to undergraduate, postgraduate, and research levels for eligible students in Tamil Nadu.",
        eligibility: "Students domiciled in Tamil Nadu belonging to eligible notified communities pursuing recognized post-matric courses, subject to annual parental income limits and academic progression norms.",
        benefits: "Covers prescribed maintenance allowance and eligible non-refundable fee components as per current government scholarship guidelines.",
        documents: [
            "Community Certificate and Family Income Certificate (Tamil Nadu e-District)",
            "Previous qualifying examination mark sheets (Class 10 / Class 12 / Degree)",
            "Current institution admission & fee receipt details",
            "Student bank account passbook for DBT disbursement",
            "Hostel certificate (if applying as a hosteller)"
        ],
        application: "Submit your application through your college scholarship nodal officer or the official Tamil Nadu State Scholarship Portal (ssp.tn.gov.in).",
        officialUrl: "https://ssp.tn.gov.in/",
        searchKeywords: "college university student education scholarship post matric ssp"
    },
    {
        id: "pre-matric-scholarship",
        name: "Pre-Matric Scholarship Scheme",
        tamilName: "பள்ளிப் படிப்பு உதவித்தொகைத் திட்டம் (Pre-Matric)",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu & Central",
        beneficiaries: ["students"],
        symbol: "📚",
        department: "BC, MBC & Minorities Welfare Department",
        mode: "Through School / Official Scholarship Portal",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/scholarship-school.jpg",
            caption: "School Education Support for Students Across Tamil Nadu"
        },
        shortDesc: "Educational financial support for eligible school students in Tamil Nadu.",
        subtitle: "Educational financial support for eligible school students in Tamil Nadu.",
        description: "Listed in the official Tamil Nadu Government schemes directory to support school students from eligible communities in continuing their schooling without financial hardship.",
        eligibility: "Available to eligible school students belonging to notified categories studying in recognized schools in Tamil Nadu, subject to family income and attendance criteria.",
        benefits: "Provides annual scholarship assistance as notified by the government for the academic year.",
        documents: [
            "School Bonafide / Study Certificate from Headmaster or Principal",
            "Community Certificate issued by Tamil Nadu Revenue Department",
            "Family Income Certificate issued by competent revenue authority",
            "Previous academic year mark sheet / promotion record",
            "Student bank passbook copy"
        ],
        application: "Applications are routed through the student's school or the designated State Scholarship Portal.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "student school scholarship pre matric"
    },
    {
        id: "free-education-scheme",
        name: "Free Education Scheme (Undergraduate Degree)",
        tamilName: "இலவசக் கல்வித் திட்டம்",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students"],
        symbol: "📖",
        department: "BC, MBC & Minorities Welfare Department",
        mode: "Through Educational Institution",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/scholarship-college.jpg",
            caption: "Tuition & Fee Support for Undergraduate Students in Tamil Nadu"
        },
        shortDesc: "Tuition and special fee support for eligible students pursuing undergraduate degrees in Tamil Nadu.",
        subtitle: "Tuition and fee support for eligible students pursuing higher education in Tamil Nadu.",
        description: "Listed in the official Tamil Nadu Government directory to reduce the financial burden of higher education fees for students from economically modest backgrounds.",
        eligibility: "Eligible students from notified communities enrolled in approved undergraduate courses in Tamil Nadu, subject to family income ceilings and merit rules.",
        benefits: "Reimbursement or exemption of prescribed tuition and special fees as specified by the department's latest guidelines.",
        documents: [
            "Community Certificate and Family Income Certificate",
            "Mark sheets of qualifying examinations",
            "College admission and fee structure certificate",
            "First Graduate Certificate (where applicable)"
        ],
        application: "Apply through your college's scholarship cell along with verified revenue certificates during the admission cycle.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "free education students school college degree"
    },
    {
        id: "free-education-diploma",
        name: "Free Education Scholarship – Diploma",
        tamilName: "பட்டயப் படிப்பு இலவசக் கல்வி உதவித்தொகை (Diploma)",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students"],
        symbol: "🏫",
        department: "BC, MBC & Minorities Welfare Department",
        mode: "Through Polytechnic / State Scholarship Portal",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/naan-mudhalvan.jpg",
            caption: "Technical & Polytechnic Diploma Education in Tamil Nadu"
        },
        shortDesc: "Scholarship support for three-year diploma and polytechnic students in Tamil Nadu.",
        subtitle: "Scholarship support for three-year diploma and polytechnic students in Tamil Nadu.",
        description: "Supports eligible Tamil Nadu students enrolled in three-year technical diploma and polytechnic courses so they can gain employable engineering and technical skills.",
        eligibility: "Students belonging to eligible communities studying in recognized government or government-aided polytechnic colleges in Tamil Nadu, within the prescribed family income limit.",
        benefits: "Covers eligible tuition/special fees and maintenance support as notified in the current government scholarship rules.",
        documents: [
            "Class 10 / qualifying mark sheet and Polytechnic admission allotment order",
            "Tamil Nadu Community Certificate",
            "Valid Family Income Certificate",
            "Bank passbook copy in the student's name"
        ],
        application: "Submit documents to the polytechnic institution's scholarship coordinator or apply via ssp.tn.gov.in.",
        officialUrl: "https://ssp.tn.gov.in/",
        searchKeywords: "diploma polytechnic technical education"
    },
    {
        id: "free-education-professional",
        name: "Free Education Scholarship – Professional Courses",
        tamilName: "தொழிற்கல்வி படிப்புகளுக்கான இலவசக் கல்வி உதவித்தொகை",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students"],
        symbol: "⚕️",
        department: "BC, MBC & Minorities Welfare Department",
        mode: "Through Counselling Quota / Institution",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/scholarship-college.jpg",
            caption: "Engineering, Medicine, Agriculture, Veterinary & Law Education Support"
        },
        shortDesc: "Fee support for Engineering, Medicine, Agriculture, Veterinary Science, and Law students.",
        subtitle: "Fee support for Engineering, Medicine, Agriculture, Veterinary Science, and Law students.",
        description: "Listed in the official Tamil Nadu directory for students admitted to professional degree courses including Engineering, Medicine, Agriculture, Veterinary Science, and Law.",
        eligibility: "Tamil Nadu students from eligible categories admitted through recognized government counselling quotas, subject to annual family income limits and academic conditions.",
        benefits: "Assistance toward prescribed tuition and examination fees as governed by current Tamil Nadu Government orders.",
        documents: [
            "Single-window Counselling Allotment Order (TNEA / Medical / Agri / Law counselling)",
            "Community Certificate and Family Income Certificate",
            "Class 12 mark sheet and Transfer Certificate",
            "College bonafide and fee details"
        ],
        application: "Apply through your professional college's scholarship section or the Tamil Nadu State Scholarship Portal after counselling admission.",
        officialUrl: "https://ssp.tn.gov.in/",
        searchKeywords: "engineering medical agriculture veterinary law professional"
    },
    {
        id: "district-level-prizes",
        name: "District-Level Prizes – Public Examinations",
        tamilName: "மாவட்ட அளவிலான பரிசுத் திட்டம் (பொதுத் தேர்வுகள்)",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students"],
        symbol: "🏆",
        department: "BC, MBC & Minorities Welfare Department",
        mode: "District Welfare Office / School Nomination",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/scholarship-school.jpg",
            caption: "Recognizing Top Class 10 & Class 12 Public Examination Achievers in Tamil Nadu"
        },
        shortDesc: "Merit recognition and cash prizes for top-performing Class 10 and Class 12 students.",
        subtitle: "Merit recognition and cash prizes for top-performing Class 10 and Class 12 students.",
        description: "A merit-recognition scheme listed in the Tamil Nadu Government directory that rewards top-scoring students in Class 10 and Class 12 public board examinations at the district level.",
        eligibility: "Students from notified communities who secure top district ranks in Tamil Nadu State Board Class 10 and Class 12 public examinations.",
        benefits: "Cash prize and certificate of merit awarded at the district level as per current department norms.",
        documents: [
            "Class 10 or Class 12 Public Examination Mark Sheet",
            "Community Certificate",
            "School Headmaster attestation / bonafide",
            "Student bank account details"
        ],
        application: "Eligible toppers are identified through school and District Backward Classes & Minorities Welfare Office records following public exam results.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "school student examination award prizes 10th 12th"
    },
    {
        id: "perarignar-anna-award",
        name: "Perarignar Anna Memorial Award",
        tamilName: "பேரறிஞர் அண்ணா நினைவு விருது",
        category: "education",
        categoryLabel: "Education",
        government: "Tamil Nadu State",
        beneficiaries: ["students"],
        symbol: "🏅",
        department: "BC, MBC & Minorities Welfare Department",
        mode: "Department / District Selection",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/scholarship-college.jpg",
            caption: "Academic Excellence Recognition for Meritorious Students in Tamil Nadu"
        },
        shortDesc: "Academic excellence award for meritorious students pursuing higher studies.",
        subtitle: "Academic excellence award for meritorious students pursuing higher studies.",
        description: "Named in honor of former Chief Minister Perarignar Anna, this scheme recognizes outstanding academic achievement among eligible students in Tamil Nadu.",
        eligibility: "Meritorious students belonging to notified categories who meet the academic score and higher-education enrollment criteria prescribed by the department.",
        benefits: "Financial award/assistance to support higher studies, subject to the current official notification.",
        documents: [
            "Qualifying public examination mark sheets",
            "Proof of admission to higher education course",
            "Community Certificate and Income Certificate",
            "Student bank account details"
        ],
        application: "Check the District Backward Classes & Minorities Welfare Office or official Tamil Nadu Government schemes portal for annual nomination details.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "anna memorial student award education"
    },

    // --- WOMEN & SOCIAL WELFARE ---
    {
        id: "magalir-urimai",
        name: "Kalaignar Magalir Urimai Thittam",
        tamilName: "கலைஞர் மகளிர் உரிமைத் திட்டம்",
        category: "welfare",
        categoryLabel: "Social Welfare",
        government: "Tamil Nadu State",
        beneficiaries: ["women", "families"],
        symbol: "👩",
        department: "Special Programme Implementation Department",
        mode: "Special Registration Camps / e-Sevai Portal",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/magalir-urimai.jpg",
            caption: "Monthly Basic Income Support for Women Heads of Households in Tamil Nadu"
        },
        shortDesc: "Monthly ₹1,000 basic income right for eligible women heads of households in Tamil Nadu.",
        subtitle: "Monthly basic income right of ₹1,000 for eligible women heads of households in Tamil Nadu.",
        description: "Kalaignar Magalir Urimai Thittam recognizes the unpaid domestic labor of women and provides monthly financial independence to eligible women heads of families across Tamil Nadu.",
        eligibility: "Women heads of families (aged 21 years and above) holding a valid Tamil Nadu Family Smart Ration Card, subject to household annual income, landholding, and exclusion norms specified by the government.",
        benefits: "₹1,000 per month deposited directly into the eligible woman beneficiary's bank account.",
        documents: [
            "Tamil Nadu Family Smart Ration Card",
            "Identity verification documents as notified by the government",
            "Active bank passbook in the applicant's name",
            "Electricity consumer number / household details (for camp verification)"
        ],
        application: "Applications and appeals are accepted during official government registration windows via designated camps, e-Sevai centres, or kmut.tn.gov.in.",
        officialUrl: "https://kmut.tn.gov.in/",
        searchKeywords: "women monthly assistance 1000 family financial welfare magalir urimai"
    },
    {
        id: "vidiyal-payanam",
        name: "Vidiyal Payanam (Zero-Ticket Bus Travel for Women)",
        tamilName: "விடியல் பயணம் திட்டம் (மகளிர் கட்டணமில்லாப் பேருந்துப் பயணம்)",
        category: "welfare",
        categoryLabel: "Social Welfare",
        government: "Tamil Nadu State",
        beneficiaries: ["women", "students", "workers"],
        symbol: "🚌",
        department: "Transport Department, Government of Tamil Nadu",
        mode: "Direct Zero-Ticket Issue on Ordinary City/Town Buses",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/vidiyal-payanam.jpg",
            caption: "Tamil Nadu State Transport Town & City Buses — Zero-Ticket Travel for Women"
        },
        shortDesc: "Free bus travel for women, trans persons, and persons with disabilities in ordinary fare state transport buses.",
        subtitle: "Zero-ticket free travel in ordinary fare town and city buses across Tamil Nadu.",
        description: "Vidiyal Payanam enables women, transgender persons, and differently-abled commuters to travel free of cost in ordinary-fare city and town buses operated by Tamil Nadu State Transport Undertakings (MTC, TNSTC).",
        eligibility: "All women, transgender persons, and persons with disabilities traveling on ordinary-fare town/city buses within Tamil Nadu.",
        benefits: "100% fare-free travel (zero-fare ticket issued by conductor), significantly lowering daily commuting costs for working women and students.",
        documents: [
            "No prior registration or application form required",
            "Disability ID card (only if availing under differently-abled category)"
        ],
        application: "Board any designated ordinary-fare state transport town/city bus and request a zero-fare ticket from the conductor.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "free bus travel women transport vidiyal payanam mtc tnstc"
    },
    {
        id: "muthulakshmi-maternity",
        name: "Dr. Muthulakshmi Reddy Maternity Benefit Scheme",
        tamilName: "டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவித் திட்டம்",
        category: "health",
        categoryLabel: "Healthcare & Nutrition",
        government: "Tamil Nadu State",
        beneficiaries: ["women", "families"],
        symbol: "🤱",
        department: "Health and Family Welfare Department (PICME)",
        mode: "Online via PICME Portal / Primary Health Centre (PHC)",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/maternity-health.jpg",
            caption: "Maternal & Infant Healthcare Support Across Tamil Nadu Primary Health Centres"
        },
        shortDesc: "Financial assistance and nutrition kits for pregnant women to ensure safe motherhood and maternal nutrition.",
        subtitle: "Financial and nutritional support for pregnant and lactating mothers in Tamil Nadu.",
        description: "Administered through the Pregnancy and Infant Cohort Monitoring and Evaluation (PICME) system, this scheme supports pregnant women with staged cash assistance and maternal nutrition kits to promote institutional delivery and healthy infant care.",
        eligibility: "Pregnant women aged 19 years and above residing in Tamil Nadu belonging to eligible socio-economic categories (up to two deliveries), registered with a Village Health Nurse / Primary Health Centre.",
        benefits: "Staged financial assistance and nutrition kits disbursed across antenatal checkups, institutional delivery, and child immunization milestones.",
        documents: [
            "PICME Registration Number (generated via VHN / PHC / e-Sevai)",
            "Mother & Child Protection (MCP) Card",
            "Tamil Nadu Family Smart Ration Card & Income Certificate",
            "Mother's active bank passbook copy"
        ],
        application: "Register early in pregnancy with your local Village Health Nurse (VHN), Urban Primary Health Centre, or via picme.tn.gov.in.",
        officialUrl: "https://picme.tn.gov.in/",
        searchKeywords: "pregnant women maternity nutrition health baby picme muthulakshmi"
    },
    {
        id: "cm-breakfast-scheme",
        name: "Chief Minister's Breakfast Scheme (Kaalai Unavu Thittam)",
        tamilName: "முதலமைச்சரின் காலை உணவுத் திட்டம்",
        category: "welfare",
        categoryLabel: "Social Welfare",
        government: "Tamil Nadu State",
        beneficiaries: ["students", "families"],
        symbol: "🍲",
        department: "Social Welfare & School Education Departments",
        mode: "Automatic at Participating Schools",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/breakfast-scheme.jpg",
            caption: "Nutritious Hot Morning Meals for Government Primary Schoolchildren"
        },
        shortDesc: "Nutritious hot breakfast provided on school working days for primary schoolchildren.",
        subtitle: "Nutritious hot breakfast provided on school working days for primary schoolchildren.",
        description: "An initiative of the Tamil Nadu Government ensuring that young schoolchildren receive a freshly cooked, nutritious breakfast every school morning—improving attendance, nutrition, and classroom focus.",
        eligibility: "Students studying in Classes 1 to 5 in participating Tamil Nadu Government and notified government-aided primary schools.",
        benefits: "Free, nutritious morning meal served at school before classes begin on all school working days.",
        documents: [
            "No separate application documents required from parents",
            "Regular enrollment in a participating government/aided primary school (EMIS)"
        ],
        application: "No separate application is needed. All enrolled primary students at covered schools automatically receive breakfast at school.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "children school breakfast food nutrition kaalai unavu"
    },
    {
        id: "social-security-pension",
        name: "Social Security Pension Schemes (Old Age / Widow / Differently Abled)",
        tamilName: "சமூகப் பாதுகாப்பு ஓய்வூதியத் திட்டங்கள்",
        category: "welfare",
        categoryLabel: "Social Welfare",
        government: "Tamil Nadu & Central",
        beneficiaries: ["seniors", "women"],
        symbol: "🤝",
        department: "Revenue and Disaster Management Department",
        mode: "Online via Tamil Nadu e-Sevai Portal",
        status: "Official Directory Verified",
        verified: true,
        visual: {
            url: "images/senior-pension.jpg",
            caption: "Monthly Social Security Pension Support for Senior Citizens & Vulnerable Citizens"
        },
        shortDesc: "Monthly pension support for destitute senior citizens, widows, and differently-abled persons.",
        subtitle: "Monthly pension support for senior citizens, widows, destitute women, and differently-abled persons.",
        description: "Administered by the Tamil Nadu Revenue and Disaster Management Department, these schemes include Indira Gandhi National Old Age Pension (IGNOAP), Destitute Widow Pension, Deserted Wives Pension, and Differently Abled Pension.",
        eligibility: "Destitute senior citizens (aged 60+), widows, or eligible persons residing in Tamil Nadu who meet the age, income, and lack-of-support criteria defined under Tamil Nadu Social Security Rules.",
        benefits: "Monthly pension (₹1,200 per month under state-enhanced norms—confirm latest G.O. for exact category rate) credited directly to the beneficiary's bank account.",
        documents: [
            "Age proof (Birth Certificate / School record / Voter ID)",
            "Smart Ration Card / Residence proof in Tamil Nadu",
            "Income / Destitute status verification (VAO / Revenue Inspector inquiry)",
            "Spouse Death Certificate (for Widow Pension) or Disability ID (for Differently Abled)",
            "Bank passbook copy"
        ],
        application: "Apply online through any authorized Tamil Nadu e-Sevai Centre or the TNeGA e-District portal (tnedistrict.tn.gov.in).",
        officialUrl: "https://tnedistrict.tn.gov.in/",
        searchKeywords: "senior citizens old age pension widow differently abled assistance"
    },

    // --- HEALTHCARE & HOUSING ---
    {
        id: "cmchistn-health",
        name: "Chief Minister's Comprehensive Health Insurance Scheme (CMCHISTN)",
        tamilName: "முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்",
        category: "health",
        categoryLabel: "Healthcare & Nutrition",
        government: "Tamil Nadu & Central (PM-JAY Converged)",
        beneficiaries: ["families", "seniors", "workers"],
        symbol: "🏥",
        department: "Health and Family Welfare Department (TNHSP)",
        mode: "District Collectorate Kiosk / e-Sevai / Empanelled Hospitals",
        status: "Active Flagship Scheme",
        verified: true,
        visual: {
            url: "images/health-insurance.jpg",
            caption: "Cashless Hospitalization & Surgical Care Across Empanelled Hospitals in Tamil Nadu"
        },
        shortDesc: "Cashless hospitalization coverage up to ₹5 lakh per family per year at empanelled hospitals.",
        subtitle: "Cashless quality medical and surgical care for eligible families in Tamil Nadu.",
        description: "CMCHISTN (converged with Ayushman Bharat PM-JAY in Tamil Nadu) provides cashless tertiary and secondary hospitalization coverage for eligible families across government and empanelled private hospitals.",
        eligibility: "Families residing in Tamil Nadu whose annual family income is within the prescribed limit (currently ₹1,20,000 per annum as per scheme norms) or families listed under eligible SECC/ration categories.",
        benefits: "Cashless medical and surgical treatment coverage up to ₹5,00,000 per family per year across approved procedures and follow-up care.",
        documents: [
            "Tamil Nadu Family Smart Ration Card",
            "Annual Family Income Certificate issued by VAO / Revenue authority",
            "Identity proof of family members for biometric/e-card enrollment"
        ],
        application: "Enroll at the CMCHISTN kiosk in your District Collectorate or e-Sevai centre to obtain your health insurance card, or verify eligibility on cmchistn.com.",
        officialUrl: "https://www.cmchistn.com/",
        searchKeywords: "hospital medical insurance surgery cashless health cmchistn"
    },
    {
        id: "innuyir-kaappom",
        name: "Innuyir Kaappom – Nammai Kaakkum 48",
        tamilName: "இன்னுயிர் காப்போம் - நம்மைக் காக்கும் 48 திட்டம்",
        category: "health",
        categoryLabel: "Healthcare & Nutrition",
        government: "Tamil Nadu State",
        beneficiaries: ["families", "workers", "students", "seniors"],
        symbol: "🚑",
        department: "Health and Family Welfare Department",
        mode: "Immediate Emergency Admission at Empanelled Hospitals",
        status: "Active Emergency Scheme",
        verified: true,
        visual: {
            url: "images/ambulance-48.jpg",
            caption: "108 Emergency Trauma Care During the Golden 48 Hours in Tamil Nadu"
        },
        shortDesc: "Free emergency life-saving medical care for the first 48 hours for road accident victims in Tamil Nadu.",
        subtitle: "Immediate cashless trauma care during the golden 48 hours after a road accident in Tamil Nadu.",
        description: "Innuyir Kaappom – Nammai Kaakkum 48 guarantees immediate, cashless emergency stabilization and life-saving procedures during the first 48 hours for anyone injured in a road accident within Tamil Nadu, regardless of income or native state.",
        eligibility: "Any road accident victim (resident or non-resident of Tamil Nadu) brought to an empanelled government or private hospital within Tamil Nadu.",
        benefits: "Free emergency medical procedures and stabilization care up to ₹1,00,000 for the critical first 48 hours without waiting for upfront payment.",
        documents: [
            "No documents required at the time of emergency admission",
            "Hospital trauma desk handles registration automatically"
        ],
        application: "Call 108 Ambulance or take the accident victim immediately to the nearest empanelled government or private hospital under Innuyir Kaappom.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "accident emergency hospital 108 trauma free treatment innuyir kaappom"
    },
    {
        id: "kalaignarin-kanavu-illam",
        name: "Kalaignarin Kanavu Illam (Rural Housing Scheme)",
        tamilName: "கலைஞரின் கனவு இல்லம் திட்டம்",
        category: "welfare",
        categoryLabel: "Social Welfare",
        government: "Tamil Nadu State",
        beneficiaries: ["families"],
        symbol: "🏠",
        department: "Rural Development and Panchayat Raj Department",
        mode: "Village Panchayat / Gram Sabha Selection",
        status: "Active Housing Scheme",
        verified: true,
        visual: {
            url: "images/rural-housing.jpg",
            caption: "Permanent Concrete Housing Support for Rural Families in Tamil Nadu"
        },
        shortDesc: "Financial assistance for eligible rural families living in huts to build permanent concrete houses.",
        subtitle: "Replacing huts with safe, permanent concrete houses for eligible rural households in Tamil Nadu.",
        description: "Kalaignarin Kanavu Illam aims to make rural Tamil Nadu hut-free by providing financial assistance to poor rural households living in thatched huts to construct durable concrete houses.",
        eligibility: "Land-owning or patta-holding rural families living in huts without a permanent pucca house, verified through Village Panchayat survey and Gram Sabha approval.",
        benefits: "Stage-wise construction grant (notified up to ₹3.50 lakh per house under current scheme guidelines) transferred directly to the beneficiary's bank account.",
        documents: [
            "House-site Patta / Land ownership document in rural panchayat",
            "Tamil Nadu Family Smart Ration Card",
            "Active bank passbook in beneficiary's name",
            "Village Panchayat / Gram Sabha beneficiary selection record"
        ],
        application: "Contact your Village Panchayat office or Block Development Office (BDO) during Gram Sabha beneficiary verification.",
        officialUrl: "https://tnrd.tn.gov.in/",
        searchKeywords: "house housing rural hut concrete home patta kalaignarin kanavu illam"
    },

    // --- AGRICULTURE & FARMERS ---
    {
        id: "pm-kisan",
        name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        tamilName: "பிரதம மந்திரி கிசான் சம்மான் நிதி (PM-KISAN)",
        category: "agriculture",
        categoryLabel: "Agriculture",
        government: "Central Government (Implemented in TN)",
        beneficiaries: ["farmers"],
        symbol: "🌱",
        department: "Department of Agriculture & Farmers Welfare",
        mode: "Online via PM-KISAN Portal / Agriculture Office / e-Sevai",
        status: "Active Central-State Scheme",
        verified: true,
        visual: {
            url: "images/farmers-paddy.jpg",
            caption: "Paddy Cultivation in Tamil Nadu — Direct Annual Income Support for Farmers"
        },
        shortDesc: "Annual ₹6,000 income support in three equal installments for eligible landholding farmer families.",
        subtitle: "Direct income support of ₹6,000 per year for eligible landholding farmer families.",
        description: "PM-KISAN provides direct financial support to landholding farmer families across Tamil Nadu to help cover agricultural input and household needs.",
        eligibility: "Cultivable landholding farmer families whose land records (Patta/Chitta) are updated in Tamil Nadu revenue records, subject to institutional/income exclusion criteria.",
        benefits: "₹6,000 per year paid in three equal installments of ₹2,000 directly into DBT-enabled bank accounts.",
        documents: [
            "Land ownership records (Computerized Patta / Chitta)",
            "Tamil Nadu Family Smart Ration Card",
            "DBT-enabled active bank account details",
            "e-KYC completion via official PM-KISAN portal or CSC/e-Sevai"
        ],
        application: "Register or check installment status on pmkisan.gov.in or visit your Block Assistant Director of Agriculture office.",
        officialUrl: "https://pmkisan.gov.in/",
        searchKeywords: "farmer agriculture 6000 income support land patta pm kisan"
    },
    {
        id: "milch-animal-loan",
        name: "Milch Animal Loan Schemes",
        tamilName: "கறவை மாடு கடன் திட்டம்",
        category: "agriculture",
        categoryLabel: "Agriculture",
        government: "Tamil Nadu State",
        beneficiaries: ["farmers", "women"],
        symbol: "🐄",
        department: "BC, MBC & Minorities Welfare / Animal Husbandry Directory",
        mode: "District Welfare Office / Cooperative Banks",
        status: "Verify Current Subsidy Rules",
        verified: true,
        visual: {
            url: "images/milch-animal.jpg",
            caption: "Dairy Cattle & Rural Livelihood Support in Tamil Nadu"
        },
        shortDesc: "Livelihood and dairy-farming loan support for purchasing milch animals in Tamil Nadu.",
        subtitle: "Livelihood and dairy-farming loan support for purchasing milch animals in Tamil Nadu.",
        description: "Listed in the Tamil Nadu Government directory to help rural families, small farmers, and eligible beneficiaries generate sustainable supplementary income through dairy farming.",
        eligibility: "Residents of Tamil Nadu belonging to eligible target categories with basic fodder/shelter arrangements for maintaining milch animals, subject to income and bank norms.",
        benefits: "Subsidized loan/margin-money assistance through cooperative or nationalized banks for purchasing milch cows/buffaloes.",
        documents: [
            "Tamil Nadu Family Smart Ration Card",
            "Community Certificate and Family Income Certificate",
            "Veterinary fitness / valuation certificate (at purchase stage)",
            "Bank account details and passport-size photographs"
        ],
        application: "Contact the District Backward Classes & Minorities Welfare Office, TABCEDCO, or your local Cooperative Society office.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "cow cattle milk dairy animal farmer loan"
    },
    {
        id: "small-medium-farmers-grant",
        name: "Grant-cum-Loan Scheme for Small and Medium Farmers",
        tamilName: "சிறு மற்றும் குறு விவசாயிகளுக்கான மானியத்துடன் கூடிய கடன் திட்டம்",
        category: "agriculture",
        categoryLabel: "Agriculture",
        government: "Tamil Nadu State",
        beneficiaries: ["farmers"],
        symbol: "🌾",
        department: "BC, MBC & Minorities Welfare / Agriculture Directory",
        mode: "District Office / Agricultural Cooperative Banks",
        status: "Verify Current Guidelines",
        verified: true,
        visual: {
            url: "images/farmers-paddy.jpg",
            caption: "Agricultural Fields in Tamil Nadu — Grant & Credit Support for Small Farmers"
        },
        shortDesc: "Financial grant and credit support for small and marginal farmers in Tamil Nadu.",
        subtitle: "Financial grant and credit support for small and marginal farmers in Tamil Nadu.",
        description: "A rural livelihood scheme listed in the official directory aimed at helping small and medium farmers invest in agricultural inputs, minor irrigation, or farm equipment.",
        eligibility: "Small and marginal farmers residing in Tamil Nadu holding eligible land records (Patta/Chitta) and belonging to notified categories, subject to income limits.",
        benefits: "Combines a government grant component with low-interest bank credit as per current scheme guidelines.",
        documents: [
            "Land ownership records (Patta, Chitta, Adangal)",
            "Small / Marginal Farmer Certificate (where required)",
            "Community Certificate and Family Income Certificate",
            "Smart Ration Card and bank account details"
        ],
        application: "Apply through the District Welfare Office, TABCEDCO, or designated Primary Agricultural Cooperative Credit Societies.",
        officialUrl: "https://www.tn.gov.in/schemes.php",
        searchKeywords: "farmer agriculture loan grant small medium"
    },

    // --- BUSINESS & ENTREPRENEURSHIP ---
    {
        id: "annal-ambedkar-business",
        name: "Annal Ambedkar Business Champions Scheme (AABCS)",
        tamilName: "அண்ணல் அம்பேத்கர் தொழில் முன்னோடிகள் திட்டம்",
        category: "business",
        categoryLabel: "Business & MSME",
        government: "Tamil Nadu State",
        beneficiaries: ["workers", "women"],
        symbol: "🏢",
        department: "Micro, Small and Medium Enterprises (MSME) Department",
        mode: "Online via Tamil Nadu MSME Portal",
        status: "Active MSME Scheme",
        verified: true,
        visual: {
            url: "images/msme-business.jpg",
            caption: "MSME & Industrial Entrepreneurship Growth in Tamil Nadu"
        },
        shortDesc: "35% capital subsidy and 6% interest subvention to empower SC/ST entrepreneurs in Tamil Nadu.",
        subtitle: "Capital subsidy and interest subvention to empower SC/ST entrepreneurs in Tamil Nadu.",
        description: "A flagship Tamil Nadu MSME Department scheme designed to promote entrepreneurship among Scheduled Caste and Scheduled Tribe communities by reducing upfront capital barriers.",
        eligibility: "Entrepreneurs belonging to SC/ST communities residing in Tamil Nadu setting up new micro, small, or medium manufacturing, service, or trading enterprises (including women entrepreneurs).",
        benefits: "Provides up to 35% capital subsidy on eligible project cost along with 6% interest subvention on term loans as per MSME Tamil Nadu guidelines.",
        documents: [
            "Community Certificate (SC/ST) issued by Tamil Nadu Revenue authority",
            "Detailed Project Report (DPR) and machinery/equipment quotations",
            "Udyam Registration Certificate",
            "Educational qualification & address proof",
            "Bank loan sanction / appraisal documents"
        ],
        application: "Register and submit your project proposal online through the official Tamil Nadu MSME portal (msmeonline.tn.gov.in) or District Industries Centre (DIC).",
        officialUrl: "https://www.msmeonline.tn.gov.in/",
        searchKeywords: "business entrepreneur startup msme sc st subsidy loan"
    }
];
