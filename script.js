
/* =====================================================
   PROFESSIONAL FACULTY PORTFOLIO WEBSITE
   COMPLETE EXPANDED SCRIPT.JS
   ===================================================== */


/* =====================================================
   1. PERSONAL DETAILS
   CHANGE YOUR DETAILS HERE
   ===================================================== */

const ME = {
    name: "Dr. Ananya Sharma",

    role: "Associate Professor",

    department: "Department of Computer Science",

    college: "Greenfield College of Engineering",

    about: "An enthusiastic academic professional dedicated to teaching, research, innovation and student development. Experienced in computer science education, academic mentoring and technical project guidance. Interested in applying modern technologies to solve real-world problems and improve educational experiences.",

    email: "ananya.sharma@example.edu",

    phone: "+91 00000 00000",

    office: "Room 214, Block B",

    address: "Greenfield College of Engineering, India",

    photo: "faculty.jpg",

    experience: "13+",

    linkedin: "#",

    googleScholar: "#",

    researchGate: "#",

    orcid: "#"
};


/* =====================================================
   2. HOME PAGE CONTENT
   ===================================================== */

const HOME = {

    introduction:
        "Welcome to my academic portfolio. I am passionate about teaching, research, innovation and continuous learning. My professional journey focuses on developing technical knowledge, encouraging creativity and helping students become confident engineers.",

    mission:
        "My mission is to provide quality education through innovative teaching methodologies, practical learning experiences and research-oriented academic activities. I aim to inspire students to become responsible professionals and lifelong learners.",

    vision:
        "My vision is to contribute to technological advancement through quality education, meaningful research and academic collaboration. I believe in creating an educational environment where knowledge, creativity and innovation work together.",

    philosophy:
        "Education is not limited to textbooks and examinations. It is a continuous process of understanding concepts, developing practical skills, solving problems and learning from experiences. I encourage students to ask questions, explore ideas and apply their knowledge.",

    interests: [
        "Artificial Intelligence",
        "Machine Learning",
        "Data Science",
        "Computer Programming",
        "Cloud Computing",
        "Internet of Things",
        "Educational Technology",
        "Research and Innovation"
    ],

    objectives: [
        ["Quality Education", "Providing an effective and student-centred learning environment."],
        ["Research Excellence", "Encouraging research activities and innovative thinking."],
        ["Practical Learning", "Connecting theoretical concepts with real-world applications."],
        ["Student Development", "Supporting students in academic and professional growth."],
        ["Technology Awareness", "Introducing students to emerging technologies."],
        ["Academic Collaboration", "Building professional relationships with educational institutions."]
    ],

    highlights: [
        ["Teaching Excellence", "Delivering engaging lectures, practical sessions and academic guidance."],
        ["Research Activities", "Exploring new technologies and contributing to academic research."],
        ["Project Mentoring", "Guiding students through technical projects and practical applications."],
        ["Professional Development", "Participating in workshops, seminars and faculty development programmes."],
        ["Academic Leadership", "Contributing to curriculum planning and institutional activities."],
        ["Community Engagement", "Supporting educational and technical awareness programmes."]
    ],

    values: [
        ["Integrity", "Maintaining honesty and responsibility in academic and professional activities."],
        ["Innovation", "Encouraging new ideas and creative approaches to problem-solving."],
        ["Collaboration", "Promoting teamwork and knowledge sharing."],
        ["Excellence", "Striving for continuous improvement in teaching and research."],
        ["Learning", "Believing in continuous learning and professional development."]
    ],

    stats: [
        ["13+", "Years of Experience"],
        ["24", "Sample Publications"],
        ["8", "Sample Awards"],
        ["30+", "Sample Events"]
    ]

};


/* =====================================================
   3. ALL WEBSITE PAGES
   ===================================================== */

const PAGES = {


/* -----------------------------------------------------
   EXPERIENCE PAGE
   ----------------------------------------------------- */

experience: ["Experience", {

    "Professional Profile": [
        ["Profile", "Academic Professional", "Dedicated to teaching, research, academic development and student mentoring in computer science and engineering."],
        ["Specialization", "Computer Science", "Academic interests include programming, artificial intelligence, machine learning and data science."],
        ["Approach", "Student-Centred Education", "Focus on interactive teaching, practical learning and continuous academic improvement."],
        ["Commitment", "Academic Excellence", "Committed to developing technical knowledge and encouraging innovative thinking."]
    ],

    "Career Overview": [
        ["2020–Present", "Associate Professor", "Greenfield College of Engineering. Teaching, research, student mentoring and academic coordination."],
        ["2015–2020", "Assistant Professor", "Riverside Institute of Technology. Undergraduate teaching, laboratory instruction and academic project guidance."],
        ["2013–2015", "Software Engineer", "Nova Systems. Software development, programming, debugging and technical collaboration."]
    ],

    "Work Experience and Responsibilities": [
        ["Teaching", "Classroom Instruction", "Planning and delivering lectures according to academic syllabi and learning objectives."],
        ["Laboratory", "Practical Sessions", "Conducting laboratory sessions to help students understand programming and technical concepts."],
        ["Research", "Research Activities", "Exploring computer science applications and participating in research-oriented activities."],
        ["Mentoring", "Student Guidance", "Supporting students in academic improvement, technical development and project work."],
        ["Administration", "Academic Coordination", "Participating in academic planning, examination activities and departmental responsibilities."],
        ["Development", "Course Development", "Preparing presentations, learning materials, assignments and practical exercises."]
    ],

    "Educational Qualifications": [
        ["2019", "Ph.D. in Computer Science", "Sample University. Research specialization in computer science."],
        ["2013", "M.Tech in Computer Engineering", "Sample Institute of Technology."],
        ["2011", "B.Tech in Computer Engineering", "Sample Engineering College."]
    ],

    "Academic Specializations": [
        ["01", "Artificial Intelligence", "Study of intelligent systems and computational approaches."],
        ["02", "Machine Learning", "Development and study of data-driven learning models."],
        ["03", "Data Science", "Data analysis, interpretation and predictive techniques."],
        ["04", "Programming", "Computer programming and software development."],
        ["05", "Database Systems", "Database design, management and information processing."],
        ["06", "Cloud Computing", "Cloud technologies and distributed computing concepts."]
    ],

    "Technical Skills": [
        ["Programming", "C and C++", "Programming fundamentals, problem-solving and algorithm development."],
        ["Programming", "Python and Java", "Application development and programming concepts."],
        ["Database", "MySQL and SQL", "Database management, queries and data organization."],
        ["Web", "HTML, CSS and JavaScript", "Website structure, presentation and interactive development."],
        ["Research", "Machine Learning and Data Mining", "Research and analytical techniques."],
        ["Tools", "VS Code, Git and Jupyter", "Software development and research environments."]
    ],

    "Teaching Competencies": [
        ["Planning", "Lesson Preparation", "Preparing structured lectures and learning objectives."],
        ["Delivery", "Interactive Teaching", "Encouraging discussions and active student participation."],
        ["Assessment", "Student Evaluation", "Conducting assignments, tests and practical assessments."],
        ["Support", "Academic Mentoring", "Providing guidance to students with different learning needs."],
        ["Innovation", "Technology-Based Learning", "Using digital tools and practical demonstrations."]
    ],

    "Research Competencies": [
        ["Analysis", "Research Problem Identification", "Identifying relevant problems and academic research opportunities."],
        ["Study", "Literature Review", "Studying existing research and identifying possible improvements."],
        ["Development", "Technical Investigation", "Exploring suitable methods and technical approaches."],
        ["Documentation", "Research Writing", "Preparing technical reports and research documentation."],
        ["Presentation", "Knowledge Sharing", "Presenting research findings in academic discussions."]
    ],

    "Administrative Responsibilities": [
        ["Academic", "Department Coordination", "Supporting departmental academic planning and activities."],
        ["Examination", "Examination Committee", "Participating in examination-related responsibilities."],
        ["Events", "Technical Event Organization", "Supporting workshops, seminars and student events."],
        ["Guidance", "Project Coordination", "Helping students and faculty coordinate project activities."],
        ["Development", "Institutional Activities", "Contributing to institutional development initiatives."]
    ],

    "Professional Development": [
        ["Training", "Faculty Development Programmes", "Participating in academic and technical training activities."],
        ["Learning", "Emerging Technologies", "Continuously exploring new developments in computer science."],
        ["Collaboration", "Academic Networking", "Interacting with academic professionals and research communities."],
        ["Improvement", "Teaching Enhancement", "Improving teaching methods through feedback and reflection."]
    ],

    "Career Achievements": [
        ["Academic", "Teaching Contributions", "Contributing to student learning and academic development."],
        ["Research", "Research Participation", "Participating in research and technical activities."],
        ["Guidance", "Student Project Support", "Guiding students in practical and technical projects."],
        ["Institutional", "College Activities", "Supporting academic and extracurricular initiatives."]
    ],

    "Career Objectives": [
        ["Objective 1", "Teaching Excellence", "Continuously improve educational quality and classroom experiences."],
        ["Objective 2", "Research Development", "Contribute to meaningful research in emerging technologies."],
        ["Objective 3", "Student Innovation", "Encourage students to develop practical and innovative solutions."],
        ["Objective 4", "Academic Collaboration", "Build productive relationships with academic institutions."]
    ]

}],


/* -----------------------------------------------------
   RESEARCH PAGE
   ----------------------------------------------------- */

research: ["Research", {

    "Research Profile": [
        ["Area", "Computer Science", "Research interests focus on modern computing technologies and their practical applications."],
        ["Approach", "Applied Research", "Emphasis on identifying technical challenges and exploring practical solutions."],
        ["Objective", "Innovation", "Encouraging research that contributes to knowledge and technological development."]
    ],

    "Research Interests": [
        ["01", "Artificial Intelligence", "Exploring intelligent systems, AI-based applications and computational problem-solving."],
        ["02", "Machine Learning", "Studying algorithms that learn from data and support predictive analysis."],
        ["03", "Data Science", "Working with data collection, processing, analysis and interpretation."],
        ["04", "Data Mining", "Exploring techniques for identifying useful patterns in large datasets."],
        ["05", "Cloud Computing", "Studying cloud infrastructure, services and distributed computing."],
        ["06", "Internet of Things", "Exploring connected devices and sensor-based applications."],
        ["07", "Educational Technology", "Investigating how technology can support teaching and learning."],
        ["08", "Smart Campus", "Exploring digital systems for improving educational institutions."]
    ],

    "Research Objectives": [
        ["Objective 1", "Problem Identification", "Identify relevant challenges in computer science and educational technology."],
        ["Objective 2", "Knowledge Development", "Study existing research and identify opportunities for improvement."],
        ["Objective 3", "Solution Development", "Explore suitable computational approaches and technical methods."],
        ["Objective 4", "Practical Applications", "Investigate how research concepts can be applied to real situations."],
        ["Objective 5", "Knowledge Sharing", "Communicate findings through research documentation and academic presentations."]
    ],

    "Research Publications": [
        ["2025", "Early Prediction of Student Learning Gaps", "Journal of Sample Computing. Demonstration publication."],
        ["2024", "Artificial Intelligence in Modern Education", "International Journal of Computer Science. Demonstration publication."],
        ["2023", "Lightweight Models for Campus Data", "International Sample Conference. Demonstration publication."],
        ["2022", "Data Analytics for Smart Learning Systems", "Research and Technology Journal. Demonstration publication."],
        ["2021", "Applications of Machine Learning in Education", "Sample Research Proceedings. Demonstration publication."]
    ],

    "Research Methodology": [
        ["Step 1", "Problem Identification", "Understand the research problem and define its objectives."],
        ["Step 2", "Literature Review", "Study existing research papers, methods and available solutions."],
        ["Step 3", "Research Design", "Select suitable methods and define the research approach."],
        ["Step 4", "Implementation", "Develop a prototype or investigate the selected solution."],
        ["Step 5", "Evaluation", "Examine results and evaluate the effectiveness of the approach."],
        ["Step 6", "Documentation", "Prepare research findings and communicate the results."]
    ],

    "Funded Research Projects": [
        ["2024", "Smart Attendance Analytics", "Demonstration project exploring intelligent attendance monitoring and data analysis."],
        ["2023", "Smart Campus Management System", "Concept for improving campus information management through digital applications."],
        ["2022", "Sensor-Based Laboratory Monitoring", "Demonstration project exploring sensor-based monitoring applications."],
        ["2021", "Student Performance Analytics", "Concept for studying academic performance data and learning patterns."]
    ],

    "Research Project Objectives": [
        ["01", "Innovation", "Explore new ideas and practical applications of emerging technologies."],
        ["02", "Efficiency", "Investigate ways to improve existing systems and processes."],
        ["03", "Usability", "Consider user requirements and practical implementation."],
        ["04", "Evaluation", "Study project performance and identify possible improvements."]
    ],

    "Research Guidance": [
        ["Ongoing", "Ph.D. Scholars", "Sample guidance in applied machine learning and computer science."],
        ["Completed", "M.Tech Dissertations", "Sample guidance in computer engineering research."],
        ["Ongoing", "Undergraduate Projects", "Guidance in programming, databases and emerging technologies."],
        ["Ongoing", "Research Discussions", "Supporting students in problem identification and technical documentation."]
    ],

    "Research Collaboration": [
        ["Academic", "Institutional Collaboration", "Encouraging academic interaction and knowledge sharing."],
        ["Technical", "Technology Communities", "Exploring research discussions with technical professionals."],
        ["Student", "Student Research Participation", "Encouraging students to participate in research activities."],
        ["Professional", "Research Networking", "Building connections with academic and research communities."]
    ],

    "Research Outcomes": [
        ["Knowledge", "Technical Understanding", "Development of deeper knowledge in selected research areas."],
        ["Innovation", "New Ideas", "Exploration of new approaches and possible applications."],
        ["Education", "Student Learning", "Connecting research concepts with student learning."],
        ["Development", "Practical Solutions", "Investigating possible improvements to existing systems."]
    ],

    "Future Research Plans": [
        ["Future 1", "AI-Based Education", "Explore intelligent applications that support educational experiences."],
        ["Future 2", "Predictive Analytics", "Study data-driven approaches for identifying useful patterns."],
        ["Future 3", "Smart Technologies", "Investigate applications of connected devices and intelligent systems."],
        ["Future 4", "Interdisciplinary Research", "Encourage research collaboration across different engineering disciplines."],
        ["Future 5", "Research Publication", "Promote quality academic writing and knowledge sharing."]
    ],

    "Research Philosophy": [
        ["Integrity", "Responsible Research", "Maintain honesty, transparency and responsible academic practices."],
        ["Curiosity", "Continuous Exploration", "Encourage questioning, investigation and learning."],
        ["Relevance", "Practical Impact", "Focus on research questions with meaningful academic or practical value."],
        ["Collaboration", "Shared Knowledge", "Promote teamwork and interdisciplinary research."]
    ]

}],


/* -----------------------------------------------------
   AWARDS PAGE
   ----------------------------------------------------- */

achievements: ["Awards", {

    "Professional Overview": [
        ["Recognition", "Academic Contributions", "Professional recognition through teaching, research and academic participation."],
        ["Commitment", "Continuous Improvement", "Dedicated to improving teaching quality and supporting student development."],
        ["Participation", "Professional Activities", "Active participation in academic and technical activities."]
    ],

    "Awards and Honours": [
        ["2025", "Best Teacher Award", "Greenfield College of Engineering. Sample recognition."],
        ["2024", "Excellence in Teaching Award", "Sample recognition for academic contributions."],
        ["2023", "Best Research Paper Award", "International Sample Conference. Demonstration entry."],
        ["2022", "Outstanding Faculty Contribution", "Sample recognition for student mentoring."],
        ["2021", "Academic Excellence Recognition", "Sample institutional recognition."]
    ],

    "Teaching Recognition": [
        ["Teaching", "Quality Classroom Instruction", "Recognition of effective teaching and student engagement."],
        ["Mentoring", "Student Development", "Supporting students through academic guidance and mentoring."],
        ["Innovation", "Innovative Teaching Methods", "Using practical activities and interactive learning approaches."],
        ["Academic", "Curriculum Contribution", "Supporting educational planning and course development."]
    ],

    "Research Recognition": [
        ["Research", "Academic Publications", "Contribution to academic writing and research activities."],
        ["Conference", "Research Presentation", "Participation in research presentations and technical discussions."],
        ["Projects", "Technical Research", "Involvement in research-oriented projects."],
        ["Guidance", "Research Mentoring", "Supporting student research and technical development."]
    ],

    "Professional Certifications": [
        ["2024", "Artificial Intelligence and Machine Learning", "Sample professional training programme."],
        ["2023", "Cloud Computing Certification", "Sample technical certification."],
        ["2022", "Faculty Development Programme", "Sample training in modern teaching methodologies."],
        ["2021", "Outcome-Based Education", "Sample academic development programme."],
        ["2020", "Programming and Software Development", "Sample technical training."]
    ],

    "Technical Training": [
        ["AI", "Artificial Intelligence Training", "Introduction to modern AI concepts and applications."],
        ["ML", "Machine Learning Training", "Learning algorithms and data-driven applications."],
        ["Cloud", "Cloud Computing Training", "Understanding cloud platforms and services."],
        ["Web", "Web Development Training", "Exploring modern web development technologies."]
    ],

    "Professional Memberships": [
        ["2018", "Professional Computing Society", "Sample professional membership."],
        ["Ongoing", "Academic Communities", "Participation in academic and professional communities."],
        ["Ongoing", "Technical Communities", "Knowledge sharing and professional interaction."],
        ["Ongoing", "Institutional Committees", "Participation in academic committees."]
    ],

    "Academic Contributions": [
        ["Curriculum", "Course Development", "Contribution to course planning and learning materials."],
        ["Assessment", "Student Evaluation", "Participation in academic assessment activities."],
        ["Guidance", "Project Mentoring", "Supporting technical projects and academic development."],
        ["Events", "Academic Activities", "Supporting technical events and workshops."]
    ],

    "Student Development Contributions": [
        ["Guidance", "Academic Mentoring", "Supporting student learning and academic improvement."],
        ["Projects", "Technical Project Guidance", "Encouraging practical application of technical knowledge."],
        ["Competitions", "Technical Competitions", "Supporting participation in technical competitions."],
        ["Innovation", "Creative Thinking", "Encouraging independent thinking and innovation."]
    ],

    "Future Goals": [
        ["Goal 1", "Professional Development", "Continue learning and improving professional skills."],
        ["Goal 2", "Research Contributions", "Contribute to meaningful research and academic activities."],
        ["Goal 3", "Student Success", "Support student development and academic achievement."],
        ["Goal 4", "Academic Excellence", "Contribute to educational quality and institutional development."]
    ]

}],


/* -----------------------------------------------------
   SEMINARS PAGE
   ----------------------------------------------------- */

seminars: ["Seminars", {

    "Professional Overview": [
        ["Focus", "Knowledge Sharing", "Sharing technical knowledge through academic talks and professional activities."],
        ["Participation", "Academic Events", "Participating in seminars, workshops and conferences."],
        ["Development", "Continuous Learning", "Exploring new ideas and emerging technological developments."]
    ],

    "Invited Talks": [
        ["2026", "Responsible AI in Classrooms", "Keynote Speaker, State Education Summit. Sample entry."],
        ["2025", "Emerging Technologies in Computer Science", "Guest Lecture, Technical Education Institute."],
        ["2024", "Getting Started in Research", "Invited Talk, Riverside Institute."],
        ["2023", "Introduction to Machine Learning", "Academic Guest Lecture."]
    ],

    "Seminars Organized": [
        ["2025", "National Seminar on Data Science", "Role: Convenor."],
        ["2024", "Artificial Intelligence and Its Applications", "Role: Organizing Committee Member."],
        ["2023", "Python Programming Bootcamp", "Role: Coordinator, 3 days."],
        ["2022", "Emerging Trends in Computer Science", "Role: Faculty Coordinator."]
    ],

    "Workshops Attended": [
        ["2025", "Workshop on Generative AI", "Sample University."],
        ["2024", "Machine Learning Applications", "Professional Training Institute."],
        ["2023", "Cloud Computing Workshop", "Technical Education Centre."],
        ["2022", "Modern Teaching Techniques", "Faculty Development Programme."],
        ["2021", "Data Analytics Workshop", "Sample Training Institute."]
    ],

    "Faculty Development Programmes": [
        ["2025", "Emerging Technologies in Education", "Sample faculty development activity."],
        ["2024", "Artificial Intelligence for Educators", "Sample professional training."],
        ["2023", "Outcome-Based Education", "Academic development programme."],
        ["2022", "Research Methodology", "Sample faculty development programme."]
    ],

    "Conferences Attended": [
        ["2025", "International Conference on Computer Science", "Academic and technical conference."],
        ["2024", "National Conference on Emerging Technologies", "Research and technology conference."],
        ["2023", "Conference on Artificial Intelligence", "Academic research conference."],
        ["2022", "Data Science Research Conference", "Technical research event."]
    ],

    "Conference Presentations": [
        ["Research", "Research Paper Presentation", "Presenting research ideas and technical findings."],
        ["Technical", "Emerging Technology Discussion", "Discussing modern developments in computer science."],
        ["Academic", "Educational Innovation", "Sharing approaches for improving learning experiences."]
    ],

    "Technical Events Organized": [
        ["Event 1", "Programming Competition", "Encouraging students to develop programming and problem-solving skills."],
        ["Event 2", "Project Exhibition", "Providing opportunities for students to demonstrate technical projects."],
        ["Event 3", "Technical Quiz", "Promoting technical awareness and teamwork."],
        ["Event 4", "Coding Workshop", "Supporting practical programming knowledge."]
    ],

    "Seminar Topics": [
        ["01", "Artificial Intelligence", "Applications and opportunities in modern technology."],
        ["02", "Machine Learning", "Fundamentals and practical applications."],
        ["03", "Data Science", "Data analysis and intelligent decision-making."],
        ["04", "Cybersecurity Awareness", "Importance of information security and responsible computing."],
        ["05", "Cloud Computing", "Modern cloud technologies and applications."],
        ["06", "Educational Technology", "Technology-based approaches to education."]
    ],

    "Professional Development": [
        ["Learning", "Emerging Technologies", "Continuously learning about modern developments."],
        ["Training", "Professional Training", "Participating in technical and academic programmes."],
        ["Sharing", "Knowledge Sharing", "Sharing experiences with students and colleagues."],
        ["Networking", "Academic Networking", "Building connections with academic professionals."]
    ],

    "Future Event Participation": [
        ["Future 1", "Research Conferences", "Participating in relevant academic conferences."],
        ["Future 2", "Technical Workshops", "Exploring new technical tools and technologies."],
        ["Future 3", "Academic Seminars", "Contributing to educational knowledge sharing."],
        ["Future 4", "Faculty Development", "Continuously improving teaching and research skills."]
    ]

}],


/* -----------------------------------------------------
   TEACHING PAGE
   ----------------------------------------------------- */

teaching: ["Teaching", {

    "Teaching Profile": [
        ["Approach", "Student-Centred Teaching", "Creating an engaging learning environment that encourages active student participation."],
        ["Method", "Concept-Based Learning", "Explaining fundamental concepts before introducing advanced applications."],
        ["Focus", "Practical Education", "Connecting theoretical concepts with laboratory exercises and projects."],
        ["Objective", "Skill Development", "Developing technical, analytical and problem-solving abilities."]
    ],

    "Teaching Philosophy": [
        ["Principle 1", "Learning by Understanding", "Encouraging students to understand concepts rather than simply memorize information."],
        ["Principle 2", "Learning by Doing", "Using laboratory activities and practical exercises to strengthen understanding."],
        ["Principle 3", "Learning Together", "Promoting discussion, teamwork and collaborative learning."],
        ["Principle 4", "Continuous Improvement", "Encouraging feedback, reflection and lifelong learning."]
    ],

    "Courses Taught": [
        ["UG", "Programming in C", "Introduction to programming, variables, data types, operators, control statements, arrays, functions, pointers and structures."],
        ["UG", "Data Structures", "Arrays, linked lists, stacks, queues, trees, graphs, searching and sorting algorithms."],
        ["UG", "Database Management Systems", "Database concepts, relational models, SQL, normalization and database design."],
        ["PG", "Machine Learning", "Introduction to machine learning, supervised learning, unsupervised learning, classification and regression."],
        ["UG", "Computer Programming", "Problem-solving techniques, algorithms, flowcharts and program development."]
    ],

    "Course Learning Objectives": [
        ["Programming", "Logical Thinking", "Develop the ability to design and implement computer programs."],
        ["Data Structures", "Efficient Data Organization", "Understand how data can be stored and processed efficiently."],
        ["Database Systems", "Data Management", "Understand database design, queries and information organization."],
        ["Machine Learning", "Intelligent Applications", "Understand basic learning algorithms and their applications."]
    ],

    "Teaching Methodologies": [
        ["01", "Interactive Lectures", "Using classroom discussions and questions to encourage student participation."],
        ["02", "Demonstration-Based Learning", "Explaining technical concepts through demonstrations."],
        ["03", "Project-Based Learning", "Using projects to connect theory with practical applications."],
        ["04", "Collaborative Learning", "Encouraging group activities and teamwork."],
        ["05", "Problem-Based Learning", "Helping students solve technical and logical problems."],
        ["06", "Digital Learning", "Using digital learning resources and educational tools."]
    ],

    "Laboratory and Practical Activities": [
        ["Programming", "Programming Exercises", "Practical implementation of programming concepts."],
        ["Database", "SQL Laboratory", "Writing queries and understanding database operations."],
        ["Data Structures", "Algorithm Implementation", "Implementing data structures and algorithms."],
        ["Projects", "Mini Project Development", "Building practical applications using programming concepts."],
        ["Evaluation", "Practical Assessment", "Evaluating student understanding through laboratory exercises."]
    ],

    "Student Mentoring": [
        ["2025", "Hackathon Finalist Team", "Sample mentoring activity."],
        ["Ongoing", "Coding Club", "Faculty adviser and technical mentor."],
        ["Ongoing", "Academic Mentoring", "Supporting students in understanding academic subjects."],
        ["Ongoing", "Career Guidance", "Helping students explore technical career opportunities."],
        ["Ongoing", "Personal Development", "Encouraging confidence, communication and teamwork."]
    ],

    "Student Project Guidance": [
        ["Project 1", "Student Management System", "A software application for organizing student information and academic records."],
        ["Project 2", "Library Management System", "A digital system for managing library books and transactions."],
        ["Project 3", "Online Examination System", "An application for managing online tests and assessments."],
        ["Project 4", "Smart Attendance System", "A technology-based approach to attendance management."],
        ["Project 5", "College Information Portal", "A web-based platform for presenting college information."],
        ["Project 6", "IoT-Based Monitoring System", "An educational project exploring sensor-based monitoring."]
    ],

    "Assessment and Evaluation": [
        ["Continuous Assessment", "Assignments", "Evaluating understanding through regular academic assignments."],
        ["Written Assessment", "Class Tests", "Testing conceptual understanding and problem-solving."],
        ["Practical Assessment", "Laboratory Work", "Evaluating implementation and programming skills."],
        ["Project Assessment", "Mini Projects", "Evaluating planning, implementation and documentation."],
        ["Feedback", "Learning Improvement", "Providing feedback to help students improve their performance."]
    ],

    "Academic Development": [
        ["Curriculum", "Course Planning", "Supporting effective academic planning and course delivery."],
        ["Resources", "Learning Materials", "Preparing notes, presentations and practical resources."],
        ["Innovation", "Teaching Improvement", "Exploring innovative approaches to teaching."],
        ["Evaluation", "Learning Outcomes", "Supporting assessment and academic improvement."]
    ],

    "College and Community Service": [
        ["Ongoing", "Examination Committee", "Sample committee membership."],
        ["2024", "Digital Literacy Drive", "Sample volunteer leadership activity."],
        ["Ongoing", "Technical Event Organization", "Supporting student technical events."],
        ["Ongoing", "Student Development", "Encouraging academic and extracurricular participation."],
        ["Ongoing", "Academic Coordination", "Supporting institutional academic activities."]
    ],

    "Student Development Outcomes": [
        ["Technical Skills", "Programming Ability", "Developing practical programming and technical skills."],
        ["Analytical Skills", "Problem Solving", "Improving analytical thinking and logical reasoning."],
        ["Communication", "Presentation Skills", "Encouraging effective communication and presentation."],
        ["Teamwork", "Collaboration", "Developing teamwork and project management skills."],
        ["Innovation", "Creative Thinking", "Encouraging students to explore new ideas and solutions."]
    ],

    "Future Teaching Goals": [
        ["Goal 1", "Modern Teaching Methods", "Explore effective and innovative teaching approaches."],
        ["Goal 2", "Digital Education", "Integrate suitable digital learning resources."],
        ["Goal 3", "Practical Learning", "Expand opportunities for hands-on learning."],
        ["Goal 4", "Student Research", "Encourage students to participate in research activities."],
        ["Goal 5", "Academic Excellence", "Continuously improve teaching quality and learning outcomes."]
    ]

}]

};


/* =====================================================
   4. GALLERY CONTENT
   PLACE PHOTOS IN YOUR WEBSITE FOLDER
   ===================================================== */

const GALLERY = [

    ["Academic Seminar", "seminar.jpg.jpeg"],
    ["Laboratory Session", "lab.jpg.jpeg"],
    ["Award Ceremony", "award.jpg.jpeg"],
    ["Student Project Exhibition", "project.jpg"],
    ["Industrial Visit", "industrial.jpg.jpeg"],
    ["Convocation Ceremony", "convocation.jpg.jpeg"],
    ["Technical Workshop", "workshop.jpg"],
    ["Classroom Teaching", "teaching.jpg"],
    ["Faculty Development Programme", "fdp.jpg"],
    ["Research Presentation", "research.jpg"],
    ["College Event", "event.jpg"],
    ["Student Interaction", "interaction.jpg"]

];


/* =====================================================
   5. NAVIGATION
   ===================================================== */

const names = {

    home: "Home",

    ...Object.fromEntries(
        Object.entries(PAGES).map(
            ([key, value]) => [key, value[0]]
        )
    ),

    gallery: "Gallery",

    contact: "Contact"

};


/* =====================================================
   6. PROFILE IMAGE
   ===================================================== */

const avatar = `
<svg class="photo" viewBox="0 0 400 500"
role="img" aria-label="Faculty profile illustration">

<circle cx="200" cy="260" r="180" fill="#c0644a"/>

<path d="M105 320Q80 70 205 80Q325 75 297 320Z"
fill="#241a17"/>

<path d="M45 500Q60 350 170 330H230Q340 350 355 500Z"
fill="#171412"/>

<path d="M170 270h60v70l-30 35-30-35z"
fill="#b97a55"/>

<ellipse cx="200" cy="205" rx="72" ry="90"
fill="#cf9069"/>

<path d="M124 205Q115 100 210 105Q285 110 278 205Q230 185 215 135Q185 190 124 205Z"
fill="#241a17"/>

<g fill="none" stroke="#171412" stroke-width="5">
<rect x="142" y="192" width="48" height="34" rx="14"/>
<rect x="210" y="192" width="48" height="34" rx="14"/>
<path d="M190 204h20"/>
</g>

<path d="M175 260q25 18 50 0"
fill="none" stroke="#7d3528" stroke-width="5"/>

<circle cx="166" cy="209" r="5"/>
<circle cx="234" cy="209" r="5"/>

</svg>
`;

const pic = () => {

    if (!ME.photo) return avatar;

    return `
        <img
            class="photo"
            src="${ME.photo}"
            alt="${ME.name}"
            onerror="this.style.display='none'"
        >
    `;

};


/* =====================================================
   7. COMMON CONTENT RENDERING
   ===================================================== */

function renderRows(items) {

    return items.map(item => `

        <div class="row">

            <span>${item[0]}</span>

            <div>

                <h3>${item[1]}</h3>

                ${item[2] ? `<p>${item[2]}</p>` : ""}

            </div>

        </div>

    `).join("");

}


function renderSections(data) {

    return Object.entries(data).map(([title, items], index) => `

        <section class="content-section">

            <h2>${title}</h2>

            ${renderRows(items)}

        </section>

    `).join("");

}


/* =====================================================
   8. HOME PAGE
   ===================================================== */

function homePage() {

    return `

        <section class="home-intro">

            <h1>WELCOME TO MY ACADEMIC PROFILE</h1>

            <div class="hero">

                <div class="hero-content">

                    <p>Hello, I am</p>

                    <h2>${ME.name}</h2>

                    <p class="role">${ME.role}</p>

                    <p>${ME.department}</p>

                    <p>${ME.college}</p>

                    <p>${HOME.introduction}</p>

                    <a href="#contact" class="btn">
                        Contact Me
                    </a>

                    <a href="#experience" class="btn">
                        Explore Profile
                    </a>

                </div>

                ${pic()}

            </div>

        </section>


        <section class="content-section">

            <h2>Academic Highlights</h2>

            <div class="stats">

                ${HOME.stats.map(stat => `

                    <div>

                        <b>${stat[0]}</b>

                        <p>${stat[1]}</p>

                    </div>

                `).join("")}

            </div>

        </section>


        <section class="content-section">

            <h2>About Me</h2>

            <p>${HOME.introduction}</p>

            <p>${ME.about}</p>

        </section>


        <section class="content-section">

            <h2>My Academic Mission</h2>

            <p>${HOME.mission}</p>

        </section>


        <section class="content-section">

            <h2>My Vision</h2>

            <p>${HOME.vision}</p>

        </section>


        <section class="content-section">

            <h2>Teaching Philosophy</h2>

            <p>${HOME.philosophy}</p>

        </section>


        <section class="content-section">

            <h2>Areas of Interest</h2>

            ${renderRows(
                HOME.interests.map((item, i) => [
                    String(i + 1).padStart(2, "0"),
                    item,
                    "Academic interest and continuous learning in this field."
                ])
            )}

        </section>


        <section class="content-section">

            <h2>Academic Objectives</h2>

            ${renderRows(HOME.objectives)}

        </section>


        <section class="content-section">

            <h2>What I Do</h2>

            ${renderRows(HOME.highlights)}

        </section>


        <section class="content-section">

            <h2>Professional Values</h2>

            ${renderRows(HOME.values)}

        </section>


        <section class="content-section">

            <h2>Academic Commitment</h2>

            <p>
                I believe that education, research and innovation
                play an important role in developing future
                professionals. My commitment is to support
                meaningful learning experiences and encourage
                students to become independent thinkers.
            </p>

        </section>


        <section class="content-section">

            <h2>Explore My Portfolio</h2>

            <p>
                Explore my professional experience, research
                activities, academic achievements, seminars,
                teaching contributions and academic gallery.
            </p>

            <a href="#research" class="btn">
                Explore Research
            </a>

            <a href="#teaching" class="btn">
                Explore Teaching
            </a>

        </section>

    `;

}


/* =====================================================
   9. GALLERY PAGE
   ===================================================== */

function galleryPage() {

    return `

        <h2>Academic Gallery</h2>

        <p>
            Welcome to my academic gallery. This section
            presents photographs of teaching activities,
            technical events, academic programmes,
            workshops and student interactions.
        </p>

        <div class="grid">

            ${GALLERY.map(item => `

                <div
                    class="tile"
                    style="background-image:url('${item[1]}')"
                >

                    <span>${item[0]}</span>

                </div>

            `).join("")}

        </div>


        <section class="content-section">

            <h2>Academic Activities</h2>

            <p>
                Academic activities provide opportunities
                to exchange ideas, develop professional
                relationships and encourage student learning.
                This gallery can be updated regularly with
                photographs from college events.
            </p>

        </section>

    `;

}


/* =====================================================
   10. CONTACT PAGE
   ===================================================== */

function contactPage() {

    const details = [

        ["Name", ME.name],

        ["Designation", ME.role],

        ["Department", ME.department],

        ["College", ME.college],

        ["Email", ME.email],

        ["Phone", ME.phone],

        ["Office", ME.office],

        ["Address", ME.address],

        ["Office Hours", "Monday to Friday, 3:00 PM – 4:00 PM"]

    ];


    return `

        <section class="content-section">

            <h2>Get in Touch</h2>

            <p>
                Thank you for visiting my academic portfolio.
                I welcome academic discussions, research
                collaborations, student project inquiries
                and professional opportunities.
            </p>

            ${renderRows(details)}

        </section>


        <section class="content-section">

            <h2>Academic Collaboration</h2>

            <p>
                I am interested in collaborating with
                academic institutions, faculty members,
                researchers and students in the areas of
                computer science, artificial intelligence,
                machine learning and emerging technologies.
            </p>

        </section>


        <section class="content-section">

            <h2>Research Enquiries</h2>

            <p>
                Researchers and students are welcome to
                connect for academic discussions,
                research guidance, technical projects
                and knowledge-sharing activities.
            </p>

        </section>


        <section class="content-section">

            <h2>Professional Connections</h2>

            <div class="row">
                <span>LinkedIn</span>
                <div>
                    <a href="${ME.linkedin}" target="_blank">
                        Visit LinkedIn Profile
                    </a>
                </div>
            </div>

            <div class="row">
                <span>Google Scholar</span>
                <div>
                    <a href="${ME.googleScholar}" target="_blank">
                        View Research Profile
                    </a>
                </div>
            </div>

            <div class="row">
                <span>ResearchGate</span>
                <div>
                    <a href="${ME.researchGate}" target="_blank">
                        Visit ResearchGate
                    </a>
                </div>
            </div>

            <div class="row">
                <span>ORCID</span>
                <div>
                    <a href="${ME.orcid}" target="_blank">
                        View ORCID Profile
                    </a>
                </div>
            </div>

        </section>


        <section class="content-section">

            <h2>Let's Connect</h2>

            <p>
                For academic enquiries, research
                collaboration and professional
                communication, please feel free
                to contact me through email.
            </p>

            <a class="btn" href="mailto:${ME.email}">
                Send an Email
            </a>

        </section>

    `;

}


/* =====================================================
   11. MAIN NAVIGATION AND PAGE DISPLAY
   ===================================================== */

function show() {

    let page = location.hash.slice(1);

    if (!names[page]) {

        page = "home";

    }


    // Navigation menu

    const nav = document.querySelector("nav");

    if (nav) {

        nav.innerHTML = Object.entries(names).map(
            ([key, value]) => `

                <a
                    href="#${key}"
                    ${key === page ? 'aria-current="page"' : ''}
                >
                    ${value}
                </a>

            `
        ).join("");

    }


    // Select content

    let content = "";


    if (page === "home") {

        content = homePage();

    }

    else if (page === "gallery") {

        content = galleryPage();

    }

    else if (page === "contact") {

        content = contactPage();

    }

    else {

        content = renderSections(PAGES[page][1]);

    }


    // Display page

    const main = document.querySelector("main");

    if (main) {

        main.innerHTML = content;

    }


    // Footer

    const footer = document.querySelector("footer");

    if (footer) {

        footer.innerHTML = `

            <p>
                ${ME.name},
                ${ME.college}.
            </p>

            <p>
                Dedicated to Teaching, Research,
                Innovation and Academic Excellence.
            </p>

            <p>
                Designed & Developed by
                <a href="#" target="_blank">
                    Incubation Center
                </a>
            </p>

        `;

    }


    // Scroll to top after navigation

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =====================================================
   12. NAVIGATION EVENTS
   ===================================================== */

window.addEventListener("hashchange", show);

show();


/* =====================================================
   13. BACK TO TOP BUTTON
   ===================================================== */

const backToTop = document.getElementById("backToTop");


if (backToTop) {

    backToTop.style.display = "none";


    window.addEventListener("scroll", function () {

        if (document.documentElement.scrollTop > 200) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =====================================================
   END OF PROFESSIONAL FACULTY PORTFOLIO SCRIPT
   ===================================================== */
