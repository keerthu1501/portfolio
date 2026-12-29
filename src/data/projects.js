// Import images correctly
import pro2 from "../common/assets/pro2.jpg";
import pro3 from "../common/assets/pro3.jpg";
import parallaxPerfume from "../common/assets/parallax-perfume.jpg";

const projects = [
  {
    id: 1,
    title: "Trolly - Electronics Store",
    description:
      "Electronics shopping e-commerce shop with a Vite + React.js user site and a Python admin panel. Superadmin can add multiple admins to manage the store, products, and orders.",
    tech: ["Vite", "React.js", "Python", "Admin Panel"],
    live: "https://trollyecommerce.vercel.app/",
    image: pro2,
  },

  {
    id: 2,
    title: "Personal Portfolio Website",
    description:
      "A modern and responsive personal portfolio built using React.js with Tailwind CSS and Bootstrap for styling. Features project showcases, animations, and a clean professional layout.",
    tech: ["React.js", "Tailwind CSS", "Bootstrap", "Firebase"],
    // github: "https://github.com/yourusername/portfolio",
    // live: "https://keerthana.dev",
    image: pro3, // Image imported above
  },
  {
    id: 3,
    title: "Parallax Perfume Site",
    description:
      "A brand promotion concept website built with React and Vite featuring smooth parallax scrolling effects, immersive product storytelling, and responsive modern visuals.",
    tech: ["React.js", "Vite", "Parallax Effect", "Concept Website"],
    live: "https://parallax-perfume-site.vercel.app/",
    image: parallaxPerfume,
  },
];

export default projects;
