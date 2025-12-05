import group_users from "./group_users.png";
import my_pic from "./my_pic.png";
import my_cv from "./my_cv.pdf";
import responsive from "./responsive.png";
import react_tailwind from "./react-tailwind.png";
import net from "./net.png";
import bug from "./bug.webp";
import html from "./html.png";
import css from "./css.png";
import tailwind from "./tailwind.png";
import bootstrap from "./bootstrap.png";
import daisy from "./daisy.png";
import js from "./js.png";
import nextjs from "./nextjs.png";
import mongo from "./mongo.webp";
import express from "./express.png";
import react from "./react.png";
import node from "./node.png";
import firebase from "./firebase.webp";

// certificate image import
import interactive from "./certificate/interactive.png";
import freecodecamp1 from "./certificate/freecodecamp-1.png";
import freecodecamp2 from "./certificate/freecodecamp-2.png";
import hakerrank from "./certificate/hakerrank.png";
import mit from "./certificate/mit.jpg";
import codedmanReact from "./certificate/codedman-react.png";
import great_stack from "./certificate/great_stack.png";
import great_stack2 from "./certificate/great_stack2.png";

// E-commerce image import
import e1 from "./E_commerce/aviato.png";
import e2 from "./E_commerce/daraz.png";
import e3 from "./E_commerce/evara.png";
import e4 from "./E_commerce/furniro.png";

// Education image import
import edu_1 from "./education/edu-1.png";

// Restaurant import
import r1 from "./Restaurant/Feastify.png";
import r2 from "./Restaurant/tomato.png";

// social media import
import s1 from "./Social-media/facebook.png";
import s2 from "./Social-media/linkedin.png";

// Business import
import b1 from "./business/b-1.png";
import b2 from "./business/b-2.png";

// portfolio import
import p1 from "./portfolio/p1.png";
import p2 from "./portfolio/p2.png";

// API import
import a1 from "./api/p-1.png";
import a2 from "./api/p-2.png";
import a3 from "./api/p3.png";
import a4 from "./api/p4.png";

// React_ECommerce image import
import E1 from "./ReactEcommerce/E1.png";

// RealState image import
import R1 from "./ReactRealstate/R1.png";

// Js Document Object Model image import
import dom_1 from "./JavaScriptDom/dom_1.png";
import dom_2 from "./JavaScriptDom/dom_2.png";

// React props handling image import
import props_p1 from "./ReactProps/p1.png";
import props_p2 from "./ReactProps/p2.png";

// React Router image import
import router1 from "./ReactRouter/router1.jpg";
import router2 from "./ReactRouter/router2.jpg";

export const assets = {
  certificate: {
    interactive,
    freecodecamp1,
    freecodecamp2,
    hakerrank,
    mit,
    codedmanReact,
    great_stack,
    great_stack2,
  },

  E_commerce: {
    e1,
    e2,
    e3,
    e4,
  },

  education_web: {
    edu_1,
  },

  Restaurant: {
    r1,
    r2,
  },

  SocialMedia: {
    s1,
    s2,
  },

  Business: {
    b1,
    b2,
  },

  portfolio: {
    p1,
    p2,
  },

  api: {
    a1,
    a2,
    a3,
    a4,
  },

  ReactEcommerce: {
    E1,
  },

  ReactRealstate: {
    R1,
  },

  JavaScriptDom: {
    dom_1,
    dom_2,
  },

  ReactProps: {
    props_p1,
    props_p2,
  },

  ReactRouter: {
    router1,
    router2,
  },

  group_users,
  my_pic,
  my_cv,
  responsive,
  react_tailwind,
  bug,
  net,
};

// certificate section start
export const certificate = [
  {
    id: "c1",
    image: assets.certificate.interactive,
    link: "https://interactivecares.com/certificate/c525889f-e41f-46d1-84be-9e6d838d9941",
    description: "Interactive cares certificate",
  },
  {
    id: "c2",
    image: assets.certificate.hakerrank,
    link: "https://www.hackerrank.com/certificates/iframe/cc7cb8ed443f",
    description: "Hacker Rank Certificate",
  },
  {
    id: "c3",
    image: assets.certificate.freecodecamp1,
    link: "https://www.freecodecamp.org/certification/ehasun/responsive-web-design",
    description: "FreeCodeCamp Certificate",
  },
  {
    id: "c4",
    image: assets.certificate.freecodecamp2,
    link: "https://www.freecodecamp.org/certification/ehasun/javascript-algorithms-and-data-structures-v8",
    description: "FreeCodeCamp Certificate",
  },
  {
    id: "c5",
    image: assets.certificate.codedmanReact,
    link: "https://codedamn.com/certificate/verify/4e47677b778a42ebca812f6ab2b9a11b60297dbe",
    description: "Codedamn Certificate",
  },
  {
    id: "c6",
    image: assets.certificate.great_stack,
    link: "https://quiz.greatstack.dev/validate/jsbsxTl45PsA6UQEosVUecmocoK6ftX2",
    description: "Great Stack Certificate",
  },
  {
    id: "c7",
    image: assets.certificate.great_stack2,
  },
];
// certificate section end

// education & skill section start
export const education = [
  {
    id: "e1",
    year: "2022-23",
    heading: "Bachelor of Business Administration (BBA)",
    place1: "Azizul Haq College, Bogura, Bangladesh",
  },
  {
    id: "e3",
    year: "2020-2021",
    heading: "Completed Intermediate - ",
    place1: "Govt.Shasultan College, Bogura, Bangladesh ",
  },
  {
    id: "e4",
    year: "2018-2019",
    heading: "Completed School life -",
    place1: "BIAM Model School & College, Bogura, Bangladesh ",
  },
];

export const skill = [
  {
    id: "s1",
    heading: "Basic Formatting Language",
    items: [html, css],
  },
  {
    id: "s2",
    heading: "Design Framework",
    items: [tailwind, bootstrap, daisy],
  },
  {
    id: "s3",
    heading: "Programming Language",
    items: [js],
  },
  {
    id: "s4",
    heading: "Full Stack Development",
    items: [mongo, express, react, node],
  },
  {
    id: "s5",
    heading: "Next level Fundamental",
    items: [nextjs, firebase],
  },
];

export const courses = [
  {
    id: "courses1",
    year: "2025",
    heading: "Completed MERN Stack Development",
    place1: "- Interactive Cares, Bangladesh",
    place2: "- Programming Hero, Bangladesh",
  },
  {
    id: "courses2",
    year: "2024",
    heading: "Completed Modern Web Development",
    place1: "- MIT Park, Bogura, Bangladesh",
    place2: "- FreeCodeCamp",
  },
];
// education & skill section end

export const services = [
  {
    id: "r1",
    image: assets.responsive,
    heading: "Responsive Web Design",
    q2: "What should I provide you ?",
    a2: "📐 Use a flexible grid layout that adjusts to the screen size.",
    a3: "🖥️ Apply different styles based on device characteristics, such as screen size or resolution.",
    a4: "🧭 Discover new type of layout.",
  },
  {
    id: "r2",
    image: assets.react_tailwind,
    heading: "Front-end Development",
    q2: "What should I provide you ?",
    a2: "🔷 Design File or Reference – Figma, PSD, or a sample website to follow the layout.",
    a3: "📄 Content – All text, images, icons, and section titles you want on the website.",
    a4: "⚙️ Functional Requirements – What should each section/component do? (e.g., form, slider, animation, etc.)",
  },
  {
    id: "r3",
    image: assets.net,
    heading: "Website Optimization",
    q2: "What should I provide you ?",
    a2: "⚡ Improve page load speed using lazy loading and optimized assets",
    a3: "⚙️ Clean up unnecessary scripts and styles",
    a4: "📈 Apply SEO best practices (meta tags, alt texts, semantic HTML)",
  },
  {
    id: "r4",
    image: assets.bug,
    heading: "Bug Fixing",
    q2: "What should I provide you ?",
    a2: "🛠️ Fix UI bugs and responsiveness issues",
    a3: "🔄 Regular content or layout updates",
    a4: "🔒 Minor security or performance fixes",
  },
  {
    id: "r5",
    heading: "API & Backend Development",
    q2: "What should I provide you ?",
    a2: "📡 Project requirements — What data should be stored & fetched?",
    a3: "📄 Any sample API response or documentation (optional).",
    a4: "🔐 Authentication rules (public/private API, user roles, etc.)",
  },
  {
    id: "r6",
    image: assets.group_users,
    heading: "Database & Authentication Setup",
    q2: "What should I provide you ?",
    a2: "🗄️ User flow — how users will sign up, login, or access the platform.",
    a3: "🧩 Any existing database or new schema requirements.",
    a4: "🔐 Security rules — admin/user roles, access permissions, protected routes.",
  },
];

// services section end

// E-commerce section start
export const E_commerce = [
  {
    id: "e1",
    image: assets.E_commerce.e1,
    heading: "Avaito",
    Project: "Frontend",
    processor: "HTML, CSS, JavaScript",
    link: "https://av.ehasun.com/",
  },
  {
    id: "e2",
    image: assets.E_commerce.e2,
    heading: "Daraz Clone",
    Project: "Frontend",
    processor: "HTML, CSS, JavaScript",
    link: "https://dz.ehasun.com/",
  },
  {
    id: "e3",
    image: assets.E_commerce.e3,
    heading: "Evara",
    Project: "Frontend",
    processor: "HTML, CSS, JavaScript",
    link: "https://evara.ehasun.com/",
  },
  {
    id: "e4",
    image: assets.E_commerce.e4,
    heading: "Furniro",
    Project: "Frontend",
    processor: "HTML, CSS, JavaScript",
    link: "https://furniro.ehasun.com/",
  },
];
// E-commerce section end

// education_web start
export const educations = [
  {
    id: "edu1",
    image: assets.education_web.edu_1,
    heading: "Eduford",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://eduford-1.ehasun.com/",
  },
];
// education_web end

// Restaurant section start
export const restaurant = [
  {
    id: "r1",
    image: assets.Restaurant.r1,
    heading: "Festify",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://festify.ehasun.com/",
  },
  {
    id: "r2",
    image: assets.Restaurant.r2,
    heading: "Tomato (Restaurant)",
    Project: "Frontend Project",
    processor: "Build With React.js",
    link: "https://tomato.ehasun.com/",
  },
];
// Restaurant section end

// Social media section start
export const Social_media = [
  {
    id: "s1",
    image: assets.SocialMedia.s1,
    heading: "FaceBook Clone",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://sb.ehasun.com/",
  },
  {
    id: "s2",
    image: assets.SocialMedia.s2,
    heading: "Linkedin Clone",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://linkedin.ehasun.com/",
  },
];
// Social media section end

// Business section start
export const business = [
  {
    id: "b1",
    image: assets.Business.b1,
    heading: "Sailor",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://mordern.ehasun.com/",
  },
  {
    id: "b2",
    image: assets.Business.b2,
    heading: "MegaKit",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://b2.ehasun.com/",
  },
];
// Business section end

// portfolio section start
export const portfolio = [
  {
    id: "p1",
    image: assets.portfolio.p1,
    heading: "Eliana",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://port1.ehasun.com/",
  },
  {
    id: "b2",
    image: assets.portfolio.p2,
    heading: "Jessica",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://jessi.ehasun.com/",
  },
];
// portfolio section end

// API section start
export const api = [
  {
    id: "a1",
    image: assets.api.a1,
    heading: "Thatix",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://thatix.ehasun.com/",
  },
  {
    id: "a2",
    image: assets.api.a2,
    heading: "Weather",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://weather.ehasun.com/",
  },
  {
    id: "a3",
    image: assets.api.a3,
    heading: "Word Meaning",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://engview.ehasun.com/index.html",
  },
  {
    id: "a4",
    image: assets.api.a4,
    heading: "Green-Earth",
    Project: "Frontend Project",
    processor: "HTML, CSS, JavaScript",
    link: "https://gearth2.netlify.app/",
  },
];
// API section end

// JS Document Object Model start
export const JS_Dom = [
  {
    id: "dom1",
    image: assets.JavaScriptDom.dom_1,
    heading: "Emergency Service Directory",
    procedure: "JS Document Object Model (DOM)",
    Project: "Frontend Project",
    link: "https://ehasun15019.github.io/Ph-Assignment--5-/",
  },
  {
    id: "dom2",
    image: assets.JavaScriptDom.dom_2,
    heading: "Payoo transaction app",
    procedure: "JS Document Object Model (DOM)",
    Project: "Frontend Project",
    link: "https://ehasun15019.github.io/payoo-transaction-project/",
  },
];
// JS Document Object Model end

/* ReactApp.jsx (E-commerce) start */
export const ReactE_commerce = [
  {
    id: "E1",
    image: assets.ReactEcommerce.E1,
    heading: "Forever",
    Project: "Frontend Project",
    processor: "Create with React",
    link: "https://lovely-froyo-344b3c.netlify.app/",
  },
];
/* ReactApp.jsx (E-commerce) end */

/* ReactApp.jsx (Real state) start */
export const ReactReal_State = [
  {
    id: "R1",
    image: assets.ReactRealstate.R1,
    heading: "Estate",
    Project: "Frontend Project",
    processor: "Create with React",
    link: "https://estate.ehasun.com/",
  },
];
/* ReactApp.jsx (Real state) end */

/* ReactApp.jsx (Props Handling) start */
export const ReactProps = [
  {
    id: "p1",
    image: assets.ReactProps.props_p1,
    heading: "Ticket System",
    Project: "Frontend Project",
    processor: "Create with React",
    link: "https://tz.ehasun.com/",
  },
  {
    id: "p2",
    image: assets.ReactProps.props_p2,
    heading: "Player Purchase",
    Project: "Frontend Project",
    processor: "Create with React",
    link: "https://bpl.ehasun.com/",
  },
];
/* ReactApp.jsx (Props Handling) end */

/* ReactApps.jsx (React Router) start */
export const ReactRouter = [
  {
    id: "router1",
    image: assets.ReactRouter.router1,
    heading: "Apps Make",
    Project: "Frontend Project",
    processor: "Create with React",
    link: "https://apify.ehasun.com/",
  },
  {
    id: "router2",
    image: assets.ReactRouter.router2,
    heading: "Book Vibe",
    Project: "Frontend Project",
    processor: "Create with React",
    link: "https://booksvbe.netlify.app/",
  },
];
/* ReactApps.jsx (React Router) end */
