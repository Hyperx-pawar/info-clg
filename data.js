// Zenith International School & Junior College - School Content Database

const schoolData = {
  name: "Zenith International School & Junior College",
  tagline: "Nurturing Minds, Shaping Futures, Leading Innovation",
  crestSymbol: "Z",
  aboutShort: "Established in 1995, Zenith International is a leading co-educational institution providing world-class education from Kindergarten to Junior College. With a modern curriculum, integrated competitive exam coaching, and advanced science and robotics labs, we prepare student leaders of tomorrow.",
  principalMessage: "Welcome to Zenith International. We believe in education that goes beyond textbooks, fostering critical thinking, athletic discipline, and creative scientific exploration. Our campus is a vibrant community where student ideas become real-world experiments.",
  
  // Notice board marquee announcements
  notices: [
    "Admissions open for Academic Year 2026-2027 (K-XII)",
    "Zenith Robotic Club wins Gold at National School STEM Olympiad 2026!",
    "Quarterly Terminal Examinations for Class IX to XII begin June 22, 2026",
    "Parent-Teacher Meeting (PTM) for Grades I-VIII scheduled for Saturday, June 13, 2026",
    "Summer Sports Camp Registrations are now open (Football, Swimming, Basketball)"
  ],

  // Classes Information
  classes: [
    {
      id: "primary",
      title: "Primary School (Grade I - V)",
      board: "CBSE / PYP Integrated",
      description: "Focuses on building core competencies in mathematics, language, and sciences through experiential, activity-based learning. Nurtures creative arts and physical coordinate development.",
      subjects: ["English Language & Literature", "Mathematics", "Environmental Studies (EVS)", "Second Language (Hindi/Regional)", "Computers & Coding", "Visual & Performing Arts"],
      duration: "5 Years",
      highlight: "Activity-based learning modules with regular field visits and audio-visual classrooms."
    },
    {
      id: "middle",
      title: "Middle School (Grade VI - VIII)",
      board: "CBSE / ICSE Hybrid Pathway",
      description: "Prepares students for analytical and structured thinking. Enhances conceptual understanding in sciences, histories, languages, and introduces logic and digital literacy.",
      subjects: ["English Literature", "Mathematics", "Integrated Science (Physics, Chemistry, Biology)", "Social Sciences (History, Civics, Geography)", "Coding & ICT", "Third Language Options"],
      duration: "3 Years",
      highlight: "Introductory science laboratory practice and foundational coding curriculum."
    },
    {
      id: "high",
      title: "High School (Grade IX - X)",
      board: "ICSE / CBSE Board",
      description: "Rigorous academic environment with focused board prep. High emphasis on logical deduction, advanced mathematical models, critical text reading, and practical science experiments.",
      subjects: ["English (Language & Literature)", "Mathematics", "Physics", "Chemistry", "Biology", "History, Civics & Geography", "Computer Applications or Commercial Studies"],
      duration: "2 Years",
      highlight: "Full-scale practical laboratory work and weekly mock board examinations."
    },
    {
      id: "junior-college",
      title: "Junior College (Grade XI - XII)",
      board: "ISC / State Board (Integrated)",
      description: "Stream-specific specialization tailored for higher education and competitive entrances. Integrated coaching for JEE (Main & Advanced), NEET-UG, and CA-Foundation.",
      streams: [
        {
          name: "Science Stream (PCM/PCB)",
          details: "Advanced Physics, Chemistry, Mathematics, Biology, and Computer Science. Direct integration with JEE/NEET test-series."
        },
        {
          name: "Commerce Stream",
          details: "Accountancy, Business Studies, Economics, and Applied Mathematics. Includes CA-Foundation preparation seminars."
        },
        {
          name: "Arts & Humanities Stream",
          details: "Psychology, Sociology, Political Science, History, and English Literature. Tailored for law and liberal arts entrance preps."
        }
      ],
      duration: "2 Years",
      highlight: "Coaching by industry-leading expert faculty with specialized mock test series."
    }
  ],

  // Labs & Facilities
  facilities: [
    {
      id: "physics-lab",
      name: "Physics Lab",
      image: "assets/classroom.png",
      description: "Equipped with state-of-the-art apparatus for mechanics, optics, thermodynamics, electromagnetism, and electronic circuits.",
      equipment: ["Laser Optics Kits", "Oscilloscopes", "Potentiometers", "Air Tracks for motion physics", "Digital Vernier Calipers"],
      experimentsHeading: "Physics Experiments Showcase"
    },
    {
      id: "chemistry-lab",
      name: "Chemistry Lab",
      image: "assets/classroom.png",
      description: "Fully-ventilated, secure lab with advanced titration setups, chemical storage, centrifuges, and spectrophotometers for deep research.",
      equipment: ["Fume Hoods", "Digital Centrifuges", "Digital Spectrophotometer", "Advanced Titration apparatus", "Organic synthesis setups"],
      experimentsHeading: "Chemistry Experiments Showcase"
    },
    {
      id: "biology-lab",
      name: "Biology Lab",
      image: "assets/library.png",
      description: "Modern facility for anatomical, botanical, and microbiological studies. Includes 4K digital microscopes and extensive specimen archives.",
      equipment: ["Digital Projection Microscope", "Centrifuge", "Human Anatomy models", "Plant Physiology kits", "Electrophoresis apparatus"],
      experimentsHeading: "Biology Experiments Showcase"
    },
    {
      id: "robotics-lab",
      name: "Robotics & Computer Lab",
      image: "assets/classroom.png",
      description: "STEM focus center equipped with high-end PCs, Arduino/Raspberry Pi development boards, 3D printers, and robotic kits for hands-on programming.",
      equipment: ["3D Printers (PLA)", "Arduino & Raspberry Pi boards", "Lego Mindstorms Kits", "IoT Sensors (Humidity, Gas, IR)", "Soldering & Mechanical stations"],
      experimentsHeading: "Robotics & STEM Inventions"
    }
  ],

  // Student Experiments / Projects
  experiments: [
    {
      id: "iot-weather",
      title: "IoT Smart Weather Station",
      category: "Robotics & STEM",
      studentName: "Aarav Mehta & Riya Sen",
      grade: "Grade XII Science",
      lab: "Robotics & Computer Lab",
      description: "Developed a solar-powered weather station using Arduino Uno and various sensors. It measures temperature, humidity, and barometric pressure, sending real-time data to a web dashboard via a Wi-Fi module.",
      image: "assets/classroom.png"
    },
    {
      id: "bio-filtration",
      title: "Bio-fuel Filtration Project",
      category: "Chemistry",
      studentName: "Vikram Malhotra",
      grade: "Grade XI Science",
      lab: "Chemistry Lab",
      description: "Synthesized bio-diesel from waste cooking oil using transesterification. Tested the efficiency and emissions compared to normal commercial fuel using organic catalysts, achieving 84% filtration rating.",
      image: "assets/classroom.png"
    },
    {
      id: "plant-hydro",
      title: "Automated Hydroponics Growth Chamber",
      category: "Biology",
      studentName: "Ananya Hegde & Sneha Roy",
      grade: "Grade X",
      lab: "Biology Lab",
      description: "Created a soil-less hydroponic chamber using liquid nutrient circulation. Fitted automated water pumps and led growing lights controlled by moisture sensors to optimize crop growth rate by 40%.",
      image: "assets/library.png"
    },
    {
      id: "smart-trash",
      title: "Smart Trash Sorting Bin",
      category: "Robotics & STEM",
      studentName: "Kabir Singh",
      grade: "Grade IX",
      lab: "Robotics & Computer Lab",
      description: "Built a waste bin utilizing IR and moisture sensors to automatically distinguish between organic, recyclable, and metallic waste, rotating a internal divider to direct garbage into the right bucket.",
      image: "assets/classroom.png"
    }
  ],

  // Sports & Athletics
  sports: {
    facilitiesDescription: "At Zenith, we believe physical training is essential for character, collaboration, and grit. Our sports infrastructure spans across premium grounds, hosting inter-school leagues and coaching by expert coaches.",
    list: [
      {
        name: "Football",
        icon: "⚽",
        facility: "FIFA-standard synthetic turf football field",
        coaching: "Daily morning & evening coaching classes. School team participates in state divisions.",
        tournament: "Hosts the annual Zenith Gold Cup Tournament."
      },
      {
        name: "Basketball",
        icon: "🏀",
        facility: "Two indoor wooden court arenas with electronic scoring boards",
        coaching: "Specialized training for shooting & defensive drills by national referees.",
        tournament: "Winners of Mumbai Inter-School Basketball League (2025)."
      },
      {
        name: "Swimming",
        icon: "🏊",
        facility: "Olympic-size 8-lane temperature-controlled swimming pool",
        coaching: "Swimming classes integrated into the timetable. Lifeguards present 24/7.",
        tournament: "Zenith Swimmers won 12 Gold Medals at CBSE Nationals."
      },
      {
        name: "Indoor Sports Area",
        icon: "♟️",
        facility: "Dedicated arena for Chess, Table Tennis, and Gymnastics",
        coaching: "Grandmaster sessions for Chess students, gymnastics floor training.",
        tournament: "Annual Inter-House Table Tennis championship."
      }
    ]
  },

  // Student Achievements & Hall of Fame
  achievements: [
    {
      name: "Aditya Verma",
      category: "Board Exam Topper",
      achievement: "99.2% in ISC Board Exams (Science Stream)",
      detail: "Aditya secured All-India Rank 3 in the board exams, achieving a perfect 100/100 in Physics, Chemistry, and Mathematics. He has been accepted into IIT Bombay.",
      year: "2025"
    },
    {
      name: "Meera Joshi",
      category: "Sports & Athletics",
      achievement: "Gold Medal at CBSE National Swimming Championships",
      detail: "Meera dominated the 100m and 200m freestyle swimming events, breaking the national school record. She has been selected for the Khelo India Youth Games.",
      year: "2026"
    },
    {
      name: "Zenith Robotics Team",
      category: "Science & Innovation",
      achievement: "1st Prize at National STEM Exhibition",
      detail: "A team of 4 students built an autonomous forest-fire detecting drone. They won a cash prize of ₹1,00,000 and a mentoring grant from the Department of Science & Technology.",
      year: "2026"
    },
    {
      name: "Sanjana Roy",
      category: "Board Exam Topper",
      achievement: "98.6% in CBSE Class X Board Exams",
      detail: "Sanjana topped the school in Grade X, securing perfect scores in Science and Social Sciences. She won the school's Scholar Badge.",
      year: "2025"
    }
  ],

  // Academic & Events Calendar
  calendar: [
    { date: "June 13, 2026", title: "Parent-Teacher Meeting (PTM)", desc: "Mandatory PTM for Grades I to VIII to discuss quarterly progress reports. 9:00 AM - 1:00 PM.", category: "Meeting", image: "assets/classroom.png" },
    { date: "June 22, 2026", title: "Quarterly Terminal Exams Begin", desc: "First term assessments for Classes IX to XII. Detailed schedule available on parent portals.", category: "Exam", image: "assets/classroom.png" },
    { date: "July 10, 2026", title: "Zenith Annual Science & STEM Fair", desc: "Students showcase Physics, Chemistry, and Robotics experiments to parents and guests.", category: "Event", image: "assets/library.png" },
    { date: "July 17, 2026", title: "Muharram Holiday", desc: "School will remain closed for all classes. Administrative office will remain shut.", category: "Holiday" },
    { date: "August 15, 2026", title: "Independence Day Celebration", desc: "Flag hoisting ceremony, cultural events, and March Past. Attendance compulsory for all.", category: "Event", image: "assets/campus.png" },
    { date: "August 28, 2026", title: "Inter-House Football Championship", desc: "Annual league match between Tigers, Falcons, Lions, and Eagles houses.", category: "Event", image: "assets/campus.png" },
    { date: "September 05, 2026", title: "Teacher's Day Celebrations", desc: "Half-day school. Special assemblies organized by student council.", category: "Event", image: "assets/classroom.png" }
  ],

  // Default Gallery Tour Images
  gallery: [
    { image: "assets/campus.png", title: "Main Campus Entrance", desc: "Lush green courtyard and Gothic administrative offices." },
    { image: "assets/classroom.png", title: "Digital Classroom Hub", desc: "Smart digital desks with individual workstation monitors." },
    { image: "assets/library.png", title: "The Grand Reading Hall", desc: "Cozy studying alcoves with reading lights and e-journals access." }
  ]
};
