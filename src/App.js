import { useState } from "react";

function App() {
  const [selectedCert, setSelectedCert] = useState(null);

  const skills = {
    Languages: ["Python", "Java", "PHP", "JavaScript"],
    Web: ["React", "Node", "Next.js", "Express", "Tailwind", "REST APIs"],
    Databases: ["MongoDB", "MySQL", "PostgreSQL"],
    Tools: ["Git", "Docker", "Postman", "Linux", "VS Code"],
    Cloud: ["AWS"],
  };

  const projects = [
    { name: "Online Auction Platform", desc: "Real-time bidding platform supporting 100+ active users with fast response.", tech: "MERN Stack" },
    { name: "Library Management System", desc: "Java + DSA based system for managing books, searching and student records.", tech: "Java + DSA" },
    { name: "Hire Ready AI", desc: "AI-powered mock interview system with question generation and timed responses.", tech: "MERN + AI" },
    { name: "Hospital Appointment System", desc: "Self-diagnosis based on symptoms + scheduling and record management.", tech: "Python + SQLite" },
    { name: "Project Management System", desc: "Full-stack task management tool with authentication.", tech: "Next.js" },
    { name: "Web Scraper", desc: "Automated data extraction tool for web content.", tech: "Python + BeautifulSoup" },
  ];

  const certs = [
    { title: "Deepfake Research Paper", img: "/IRJMETS61100023936-1_page-0001.jpg", alt:"certificate"},
    { title: "HireReady AI Publication", img: "/Mrinal_page-0001.jpg", alt:"certificate" },
    { title: "Python with DS - NPTEL", img: "/Python for Data Science_page-0001.jpg", alt:"certificate" },
    { title: "Deloitte Data Analyst Simulation", img:"/deloitte data analysis_page-0001.jpg", alt:"certificate"},
    { title: "PowerBI + Tableau + SQL", img: "/udemy certificate powerbi tableau sql_page-0001.jpg" , alt:"certificate"},
    { title: "Python Training Program", img: "/Screenshot 2025-11-29 143832.png" , alt:"certificate"},
    { title: "Deloitte Cyber Job Simulation", img:"/deloitte_page-0001.jpg", alt:"certificate"},
    { title: "EYGDS- Mern stack Internship Certification", img:"/Mrinal Narendra More_Certificate_page-0001.jpg", alt:"certificate"},
    { title: "Data Science and Machine Learning Platform", img:"/ds and ml_page-0001.jpg", alt:"certificate"}
  ];

  return (
    <div className="min-h-screen bg-[#FFF5F7] text-[#2B1C22] font-[Poppins]">

      {/* Header */}
      <header className="sticky top-0 bg-[#FFF5F7]/80 backdrop-blur-md shadow-sm py-5 z-50 border-b border-[#F4DADF]">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
          <h1 className="font-bold text-xl text-[#A73766]">Mrinal More</h1>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:text-[#A73766] transition">About</a>
            <a href="#skills" className="hover:text-[#A73766] transition">Skills</a>
            <a href="#projects" className="hover:text-[#A73766] transition">Projects</a>
            <a href="#certificates" className="hover:text-[#A73766] transition">Certificates</a>
            <a href="#contact" className="hover:text-[#A73766] transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-16 space-y-24">

        {/* Hero Section */}
<section className="flex flex-col md:flex-row items-center justify-between gap-10">
  
  {/* Left Text */}
  <div className="text-left max-w-xl">
    <h2 className="text-5xl font-semibold text-[#74264C]">Hi, I'm Mrinal</h2>
    <p className="mt-5 text-base leading-relaxed text-[#4E3340]">
      Final-year engineering student focused on full stack development, data analytics and building meaningful digital solutions using MERN, Python and modern cloud tools.
    </p>
    <br></br>
    <h2 className="text-3xl font-semibold text-[#74264C]">About Me</h2>
    <p className="mt-5 text-base leading-relaxed">
            I enjoy building useful, clean and well-structured applications. I'm interested in AI, scalable backend systems and intuitive interfaces.
            My goal is to work in a space where technology, design and problem solving meet real-world use cases.
          </p>
          <p className="text-base mt-3">
            Outside computing I enjoy swimming, reading and music.
          </p>
  </div>

  {/* Right Image */}
  <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-lg border border-[#F4CBD9] bg-[#FDEDF2]">
    <img 
      src="/photo professional.jpg" 
      alt="Mrinal" 
      className="w-full h-full object-cover"
    />
  </div>

</section>


        {/* Skills */}
        <section id="skills">
          <h2 className="text-3xl font-semibold text-[#74264C] mb-6">Skills</h2>

          <div className="space-y-6">
            {Object.entries(skills).map(([category, list]) => (
              <div key={category}>
                <p className="text-base font-medium text-[#A73766]">{category}</p>
                <div className="flex flex-wrap gap-3 mt-3">
                  {list.map(skill => (
                    <span
                      key={skill}
                      className="px-4 py-1.5 bg-white text-sm rounded-full shadow-sm border border-[#EDCED9]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <h2 className="text-3xl font-semibold text-[#74264C] mb-8">Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map(p => (
              <div
                key={p.name}
                className="p-6 rounded-xl bg-white border border-[#F5DDEA] shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-[#A73766]">{p.name}</h3>
                <p className="text-sm text-[#80606D]">{p.tech}</p>
                <p className="mt-4 text-base leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates">
          <h2 className="text-3xl font-semibold text-[#74264C] mb-8">Certificates & Achievements</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {certs.map((c, i) => (
              <div
                key={i}
                onClick={() => setSelectedCert(c)}
                className="rounded-xl bg-white p-5 shadow-sm border border-[#F5DDEA] cursor-pointer hover:scale-[1.02] transition duration-200"
              >
                <div className="h-40 bg-[#FCE8EF] rounded-lg flex items-center justify-center text-sm text-[#A6808C] overflow-hidden">
                  {c.img ? <img src={c.img} className="rounded-lg h-full w-full object-cover" /> : "Image Placeholder"}
                </div>
                <p className="text-base font-medium mt-4">{c.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Modal */}
       {selectedCert && (
  <div
    className="fixed inset-0 backdrop-blur-md bg-black/20 flex items-center justify-center z-50 p-4"
    onClick={() => setSelectedCert(null)}
  >
    <div
      className="relative max-h-[90vh] max-w-[90vw] overflow-auto rounded-xl bg-white shadow-lg"
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={selectedCert.img}
        alt={selectedCert.title}
        className="w-auto h-auto max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
      />

      {/* Close Button */}
      <button
        onClick={() => setSelectedCert(null)}
        className="absolute top-2 right-2 px-3 py-1 bg-[#A73766] text-white rounded-full text-sm hover:bg-[#8F2E56] transition"
      >
        Close
      </button>
    </div>
  </div>
)}


        {/* Experience */}
        <section>
          <h2 className="text-3xl font-semibold text-[#74264C] mb-8">Experience</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#FFD8E1]">
              <p className="font-semibold text-lg text-[#A73766]">Full Stack Intern — Aneero Pvt Ltd (Current)</p>
              <p className="text-base mt-3">Working on AI integrations, Supabase and Next.js development.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#FFD8E1]">
              <p className="font-semibold text-lg text-[#A73766]">Web Developer Intern — EY GDS (2025) </p>
              <p className="text-base mt-3">Built MERN features, UI improvements and worked on product refinement.</p>
            </div>

            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#FFD8E1]">
              <p className="font-semibold text-lg text-[#A73766]">Python Training program — Bharat Soft Solutions (2022) </p>
              <p className="text-base mt-3">Got hands on experience in implementing complex python functions.</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="text-center">
          <h2 className="text-3xl font-semibold text-[#74264C] mb-6">Get in Touch</h2>
          <h2 className="text-2xl text-[#74264C] mb-6">moremrinal@gmail.com</h2>
          
        </section>

      </main>
    </div>
  );
}

export default App;
