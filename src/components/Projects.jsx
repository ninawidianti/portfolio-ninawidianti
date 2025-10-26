import React from "react";

// === Import gambar dummy (ganti nanti sesuai proyek kamu) ===
import kampungadat from "../assets/kampung-adat.jpg";
import desaImg from "../assets/desa-wisata.jpg";
import pisangmeledak from "../assets/pisang-meledak.jpg";
import shopImg from "../assets/online-shop.jpg";
import man1Img from "../assets/man1-bukittinggi.jpg";
import inventoriImg from "../assets/inventori-ti.jpg";
import plafonImg from "../assets/plafon-idn.jpg";
import talkmasterImg from "../assets/talkmaster.jpg";
import gospeakImg from "../assets/gospeak.jpg";
import withmeImg from "../assets/withme.jpg";
import logoImg from "../assets/logo-rekubi.jpg";

const projects = [
  {
    title: "Virtual Tour Perkampungan Adat Sijunjung",
    category: "Virtual Tour | Projek Program Inovillage (2024) - Hipster",
    desc: `Virtual Tour Perkampungan Adat Sijunjung berbasis web ini menghadirkan pengalaman interaktif untuk menjelajahi keindahan dan kearifan budaya Minangkabau secara daring. Melalui tampilan 360 derajat, pengunjung dapat berjalan menyusuri deretan Rumah Gadang, melihat detail arsitektur tradisional, serta mengenal kehidupan masyarakat adat tanpa harus datang langsung ke lokasi. Platform ini menjadi sarana edukatif dan promosi wisata yang memudahkan siapa pun untuk menikmati pesona Perkampungan Adat Sijunjung dengan cara modern dan menarik.`,
    image: kampungadat,
    virtualTour: "https://kampungadat.sajalankasih.id/virtual-tour",
  },
  {
    title: "Aplikasi Desa Wisata Sanjai",
    category: "MOBILE | Projek Tugas Akhir (2025) - Fullstack",
    desc: `Aplikasi Desa Wisata Sanjai dikembangkan untuk mempermudah proses pemesanan paket wisata dan produk UMKM secara digital. 
    Dibangun menggunakan Flutter (frontend) dan Laravel (backend), sistem ini memiliki tiga aktor utama: Super Admin, UMKM, dan User.`,
    image: desaImg,
    githubFrontend: "https://github.com/ninawidianti/frontend.git",
    githubBackend: "https://github.com/ninawidianti/backend.git",
    figma: "https://www.figma.com/design/bctn2OpyI5E8bdH0Nb2LTj/Desa-Wisata-Sanjai?node-id=14-317&t=tLYRkqwBAlt4a3N6-1",
  },
  {
    title: "Aplikasi Pisang Meledak",
    category: "MOBILE | Projek Tugas Akhir Semester (2024) - Frontend",
    desc: `Aplikasi Pisang Meledak merupakan solusi mobile berbasis Flutter yang dirancang untuk membantu pengelolaan usaha kuliner Pisang Meledak agar lebih efisien dan modern. Fokus utama aplikasi ini adalah pencatatan keuangan dan pemesanan online, sehingga proses bisnis dapat berjalan lebih cepat, akurat, dan terstruktur.`,
    image: pisangmeledak,
    githubFrontend: "https://github.com/ninawidianti/pisang_meledak.git",
    githubBackend: "https://github.com/ninawidianti/backend-pisang.git",
    //figma: "https://www.figma.com/design/bctn2OpyI5E8bdH0Nb2LTj/Desa-Wisata-Sanjai?node-id=14-317&t=tLYRkqwBAlt4a3N6-1",
  },
  {
    title: "Online Shop Nina",
    category: "MOBILE | Competition Project Team (2024) - Fullstack",
    desc: `Aplikasi online shop berbasis Flutter yang dirancang untuk memberikan pengalaman belanja mobile yang nyaman dan interaktif. 
    Menyediakan fitur CRUD produk, detail produk, serta UI intuitif.`,
    image: shopImg,
    githubFrontend: "https://github.com/ninawidianti/OnlineShopNina.git",
  },
  {
    title: "Website MAN 1 Bukittinggi",
    category: "WEB | Project Tugas Kuliah (2023) - Frontend",
    desc: `Website sekolah MAN 1 Kota Bukittinggi yang dikembangkan menggunakan Bootstrap. 
    Menampilkan profil sekolah, artikel kegiatan, jurusan, ekstrakurikuler, dan prestasi siswa.`,
    image: man1Img,
    // githubFrontend: "#",
    // figma: "#",
  },
  {
    title: "Website Sistem Inventori Jurusan TI",
    category: "WEB | Project Tugas Kuliah (2023) - Frontend",
    desc: `Website inventori yang dikembangkan oleh tim Nina Widianti, Basmida Laia, dan Muhammad Fadlan. 
    Menyediakan fitur pengelolaan stok dan peminjaman barang untuk lingkungan akademik.`,
    image: inventoriImg,
    github: "https://github.com/ninawidianti/pbl-inventori.git",
    // figma: "#",
  },
  {
    title: "Web Plafon.IDN",
    category: "UI/UX | Projek Magang (2025)",
    desc: `Plafon.IDN adalah platform rekomendasi café di Kota Padang yang menyajikan informasi terkait suasana, menu, dan fasilitas. 
    Dirancang dengan pendekatan desain modern dan pengalaman pengguna yang intuitif.`,
    image: plafonImg,
    figma: "https://www.figma.com/design/j3aeoqMv2CNvY4rdiYpMbh/PROJECT-MAGANG?node-id=208-241&t=D4Z6VUYWlwYr4bMw-1",
  },
  {
    title: "TalkMaster",
    category: "UI/UX | Competition Project Team (2023)",
    desc: `TalkMaster adalah desain aplikasi mobile yang membantu pengguna meningkatkan keterampilan public speaking melalui fitur 
    virtual speech, live sessions, video tutorial, dan komunitas pembelajaran.`,
    image: talkmasterImg,
    figma: "https://www.figma.com/design/eW7buCDbkIVYBF9KMoj6BA/Untitled?node-id=0-1&t=wlaqmmOfea2bDyZj-1",
  },
  {
    title: "GoSpeak",
    category: "UI/UX | Competition Project Team (2023)",
    desc: `Aplikasi desain mobile yang melatih pengguna dalam public speaking dengan fitur virtual speech, video tutorial, 
    live sessions, dan ruang komunitas untuk latihan serta berbagi pengalaman.`,
    image: gospeakImg,
    figma: "#",
  },
  {
    title: "WithMe",
    category: "UI/UX | Competition Project Team (2023)",
    desc: `WithMe adalah desain aplikasi inklusi sosial yang membantu teman-teman tuna rungu dan tuna wicara berkomunikasi. 
    Memiliki fitur translate, transcribe, karir, dan komunitas.`,
    image: withmeImg,
    figma: "#",
  },
  {
    title: "Logo Project Collection",
    category: "LOGO | Rekubi - Rendang Pucuk Ubi, GreenHarvest, NAW Architect",
    desc: `Kumpulan karya logo yang dibuat untuk proyek kuliah dan freelance, termasuk logo REKUBI, GREENHARVEST, dan NAW Architect.`,
    image: logoImg,
    //figma: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projek Saya</h2>
      <div className="project-grid">
        {projects.map((p, index) => (
          <div key={index} className={`project-card ${p.highlight ? "highlight-card" : ""}`}>
            <div className="project-img-container">
              <img src={p.image} alt={p.title} className="project-img" />
            </div>
            <div className="project-content">
              <p className="project-category">{p.category}</p>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-links">
                {p.githubFrontend && (
                  <a href={p.githubFrontend} target="_blank" rel="noopener noreferrer" className="btn-link">
                    💻 GitHub
                  </a>
                )}
                {p.githubBackend && (
                  <a href={p.githubBackend} target="_blank" rel="noopener noreferrer" className="btn-link">
                    ⚙️ Backend
                  </a>
                )}
                {p.figma && (
                  <a href={p.figma} target="_blank" rel="noopener noreferrer" className="btn-link figma">
                    🎨 Figma
                  </a>
                )}
                {p.virtualTour && (
                  <a
                    href={p.virtualTour}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link tour"
                  >
                    🌐 Virtual Tour
                  </a>
                )}

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
