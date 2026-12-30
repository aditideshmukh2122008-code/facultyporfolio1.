// ===== CHANGE DETAILS HERE =====
const ME={
 name:"Dr. Ananya Sharma", role:"Associate Professor, Computer Science",
 college:"Greenfield College of Engineering",
 about:"I teach computer science and research how machine learning can support students. My classes connect theory with hands-on projects.",
 email:"ananya.sharma@example.edu", phone:"+91 00000 00000", office:"Room 214, Block B",
 photo:"faculty.jpg" // e.g. "teacher.jpg" (same folder) or a data: URI
};
// Each entry: [year or tag, title, details]
const PAGES={
 experience:["Experience",{
  "Work experience":[["2020–now","Associate Professor","Greenfield College of Engineering","Teaching undergraduate and postgraduate engineering students.

Developing innovative teaching methodologies.

Guiding students in academic projects and research activities.

Conducting practical sessions, workshops and technical seminars.

Supporting students in technical competitions and hackathons."],["2015–20","Assistant Professor","Riverside Institute of Technology","Delivered lectures on computer science subjects.

Prepared course materials and laboratory assignments.

Guided students in programming and technical projects.

Participated in academic development activities."],["2013–15","Software Engineer","Nova Systems","Worked on software development projects.

Participated in software testing and debugging.

Collaborated with development teams."]],
  "Education":[["2019","PhD, Computer Science","Sample University"],["2013","M.Tech","Sample Institute of Technology"],["2011","B.Tech","Sample Engineering College"]],
  "Skills":[["Code","Python, Java, SQL",""],["Research","Machine learning, data mining",""]]}],
 research:["Research",{
  "Publications":[["2025","Early prediction of student learning gaps","Journal of Sample Computing"],["2023","Lightweight models for campus data","International Sample Conference"]],
  "Funded projects and patents":[["2024","Smart attendance analytics","Principal investigator, college seed grant"],["2022","Sensor-based lab monitor","Patent application (sample)"]],
  "Research guidance":[["Ongoing","2 PhD scholars","Applied machine learning"],["Done","14 M.Tech dissertations",""]]}],
 achievements:["Awards",{
  "Awards":[["2025","Best Teacher Award","Greenfield College"],["2023","Best Paper Award","International Sample Conference"]],
  "Certificates":[["2024","Faculty Development Programme in AI","Two weeks, sample academy"],["2022","Cloud Computing Certification","Sample provider"],["2021","Outcome-Based Education","Sample training centre"]],
  "Memberships":[["2018","Professional computing society","Life member (sample)"]]}],
 seminars:["Seminars",{
  "Invited talks":[["2026","Responsible AI in classrooms","Keynote, State Education Summit"],["2024","Getting started in research","Riverside Institute"]],
  "Organised":[["2025","National Seminar on Data Science","Convener"],["2023","Python bootcamp","Coordinator, 3 days"]],
  "Attended":[["2025","Workshop on generative AI","Sample University"]]}],
 teaching:["Teaching",{
  "Courses":[["UG","Data Structures","Semester 3"],["UG","Database Systems","Semester 4"],["PG","Machine Learning","Semester 1"]],
  "Student mentoring":[["2025","Hackathon finalist team","Mentor"],["Ongoing","Coding club","Faculty adviser"]],
  "College and community service":[["Now","Examination committee","Member"],["2024","Digital literacy drive","Volunteer lead"]]}]
};
// Gallery: [caption, image link (optional)]
const GALLERY=[["Annual seminar","seminar.jpg.jpeg"],["Lab session","lab.jpg.jpeg"],["Award ceremony","award.jpg.jpeg"],["Project expo",""],["Industrial visit","industrial.jpg.jpeg"],["Convocation","convocation.jpg.jpeg"]];
// ===== END OF DETAILS =====
const avatar=`<svg class="photo" viewBox="0 0 400 500" role="img" aria-label="Illustrated portrait of a teacher"><circle cx="200" cy="260" r="180" fill="#c0644a"/><path d="M105 320Q80 70 205 80Q325 75 297 320Z" fill="#241a17"/><path d="M45 500Q60 350 170 330H230Q340 350 355 500Z" fill="#171412"/><path d="M170 270h60v70l-30 35-30-35z" fill="#b97a55"/><ellipse cx="200" cy="205" rx="72" ry="90" fill="#cf9069"/><path d="M124 205Q115 100 210 105Q285 110 278 205Q230 185 215 135Q185 190 124 205Z" fill="#241a17"/><g fill="none" stroke="#171412" stroke-width="5"><rect x="142" y="192" width="48" height="34" rx="14"/><rect x="210" y="192" width="48" height="34" rx="14"/><path d="M190 204h20"/></g><path d="M175 260q25 18 50 0" fill="none" stroke="#7d3528" stroke-width="5"/><circle cx="166" cy="209" r="5"/><circle cx="234" cy="209" r="5"/></svg>`;
const pic=()=>ME.photo?`<img class="photo" src="${ME.photo}" alt="${ME.name}">`:avatar;
const names={home:"Home",...Object.fromEntries(Object.entries(PAGES).map(([k,v])=>[k,v[0]])),gallery:"Gallery",contact:"Contact"};
function show(){
 let p=location.hash.slice(1); if(!names[p])p="home";
 document.querySelector("nav").innerHTML=Object.entries(names).map(([k,v])=>`<a href="#${k}" ${k==p?'aria-current="page"':''}>${v}</a>`).join("");
 let h;
 if(p=="home") h=`<h1>PORTFOLIO</h1><div class="hero"><div><p>Hello, I’m</p><h2>${ME.name}</h2><p class="role">${ME.role}</p><p>${ME.college}</p><p>${ME.about}</p><a class="btn" href="#contact">Contact me</a></div>${pic()}</div><div class="stats"><div><b>13+</b>years of experience</div><div><b>24</b>publications</div><div><b>8</b>awards</div><div><b>30+</b>seminars</div></div>`;
 else if(p=="contact") h=`<h2>Let’s connect</h2>`+[["Email",ME.email],["Phone",ME.phone],["Office",ME.office],["College",ME.college],["Hours","Monday to Friday, 3–4 pm"]].map(r=>`<div class="row"><span>${r[0]}</span><div>${r[1]}</div></div>`).join("");
 else if(p=="gallery") h=`<h2>Gallery</h2><div class="grid">`+GALLERY.map(g=>`<div class="tile"${g[1]?` style="background-image:url('${g[1]}')"`:""}>${g[0]}</div>`).join("")+`</div>`;
 else h=Object.entries(PAGES[p][1]).map(([t,l])=>`<h2>${t}</h2>`+l.map(r=>`<div class="row"><span>${r[0]}</span><div><h3>${r[1]}</h3><p>${r[2]}</p></div></div>`).join("")).join("");
 document.querySelector("main").innerHTML=h;
 document.querySelector("footer").textContent=`${ME.name}, ${ME.college}. Sample details for demonstration.`;
 scrollTo(0,0);
}
addEventListener("hashchange",show); show();
const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
};

// Scroll smoothly to top
backToTop.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
