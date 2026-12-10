export interface Project {
  id: string;
  title: string;
  category: string[];
  description: string;
  imageUrl: string;
  hoverImages?: string[];
  link: string;
  externalUrl?: string;
}

export const projects: Project[] = [
  {
    id: "14",
    title: "Servicio Confluencia",
    category: ["Industria", "Diseño Web", "Desarrollo Web"],
    description:
      "Sitio para una empresa de hormigón, asfalto, áridos y maquinaria pesada de Neuquén: servicios, obras realizadas, novedades y bases operativas en la Patagonia.",
    imageUrl: "/images/projects/banner-confluencia.webp",
    hoverImages: [
      "/images/projects/confluencia/1.webp",
      "/images/projects/confluencia/2.webp",
      "/images/projects/confluencia/3.webp",
      "/images/projects/confluencia/4.webp",
      "/images/projects/confluencia/5.webp",
    ],
    link: "/work/servicio-confluencia",
    externalUrl: "https://servicioconfluencia.com.ar/",
  },
  {
    id: "13",
    title: "G&G Servicios",
    category: ["Industria", "Diseño Web", "Desarrollo Web"],
    description:
      "Sitio para una empresa de alquiler y mantenimiento de flota liviana para Oil & Gas en Vaca Muerta: intro animada, catálogo de flota por categoría, taller y certificaciones.",
    imageUrl: "/images/projects/banner-gyg.webp",
    hoverImages: [
      "/images/projects/gyg/1.webp",
      "/images/projects/gyg/2.webp",
      "/images/projects/gyg/3.webp",
      "/images/projects/gyg/4.webp",
      "/images/projects/gyg/5.webp",
    ],
    link: "/work/gyg-servicios",
    externalUrl: "https://www.gygservicios.com.ar/",
  },
  {
    id: "12",
    title: "Tres G Ambiental",
    category: ["Industria", "Diseño Web", "Desarrollo Web"],
    description:
      "Sitio para una empresa de transporte y gestión de residuos especiales y alquiler de contenedores en Neuquén y Río Negro, con recorridos separados para industria y particulares.",
    imageUrl: "/images/projects/banner-tresg.webp",
    hoverImages: [
      "/images/projects/tresg/1.webp",
      "/images/projects/tresg/2.webp",
      "/images/projects/tresg/3.webp",
      "/images/projects/tresg/4.webp",
      "/images/projects/tresg/5.webp",
    ],
    link: "/work/tres-g",
    externalUrl: "https://www.tresgsrl.com.ar/",
  },
  {
    id: "11",
    title: "Terraza Norte",
    category: ["Bienes Raíces", "Diseño Web", "Desarrollo Web"],
    description:
      "Sitio del polo gastronómico y parking subterráneo de Neuquén: recorrido por la arquitectura, la propuesta gastronómica y el tour virtual.",
    imageUrl: "/images/projects/banner-terraza.webp",
    hoverImages: [
      "/images/projects/terraza/1.webp",
      "/images/projects/terraza/2.webp",
      "/images/projects/terraza/3.webp",
      "/images/projects/terraza/4.webp",
      "/images/projects/terraza/5.webp",
    ],
    link: "/work/terraza-norte",
    externalUrl: "https://www.terrazanorte.com/",
  },
  {
    id: "10",
    title: "Triestudio",
    category: ["Diseño Web", "Desarrollo Web", "Branding"],
    description:
      "Sitio institucional para un estudio creativo: home animada, grilla de servicios y portfolio de campañas, branding y audiovisual.",
    imageUrl: "/images/projects/banner-trie.webp",
    hoverImages: [
      "/images/projects/trie/1.webp",
      "/images/projects/trie/2.webp",
      "/images/projects/trie/3.webp",
      "/images/projects/trie/4.webp",
      "/images/projects/trie/5.webp",
    ],
    link: "/work/triestudio",
    externalUrl: "https://www.triestudio.com.ar/",
  },
  {
    id: "09",
    title: "Afflora Sentidos",
    category: ["Diseño Web", "Desarrollo Web", "Branding"],
    description:
      "Sitio inmersivo para una marca de aromas y bienestar, con narrativa sensorial, animaciones de scroll y navegación bilingüe.",
    imageUrl: "/images/projects/banner-afflora.webp",
    hoverImages: [
      "/images/projects/afflora/1.webp",
      "/images/projects/afflora/2.webp",
      "/images/projects/afflora/3.webp",
      "/images/projects/afflora/4.webp",
      "/images/projects/afflora/5.webp",
    ],
    link: "/work/afflora",
    externalUrl: "https://www.afflora.com.ar/",
  },
  {
    id: "01",
    title: "CASE Company",
    category: ["E-commerce Mayorista", "Diseño de Interfaz", "Desarrollo"],
    description:
      "Plataforma de comercio electrónico mayorista con panel de administración personalizado y diseño de interfaz de usuario.",
    imageUrl: "/images/projects/banner-case.jpg",
    hoverImages: [
      "/images/projects/case/1.png",
      "/images/projects/case/2.png",
      "/images/projects/case/3.png",
      "/images/projects/case/4.png",
      "/images/projects/case/5.png",
      "/images/projects/case/6.png",
      "/images/projects/case/7.png",
    ],
    link: "/work/case-company",
    externalUrl: "https://www.teamcase.ar/ar",
  },
  {
    id: "03",
    title: "Vivra Guemes",
    category: ["Bienes Raíces", "Visualización 3D", "Desarrollo Web"],
    description:
      "Plataforma de exhibición inmobiliaria con recorridos inmersivos de apartamentos en 3D.",
    imageUrl: "/images/projects/banner-vivra.jpg",
    hoverImages: [
      "/images/projects/vivra/1.png",
      "/images/projects/vivra/2.png",
      "/images/projects/vivra/3.png",
      "/images/projects/vivra/4.png",
    ],
    link: "/work/vivra-guemes",
    externalUrl: "https://www.vivraguemes.com.ar/new",
  },
  {
    id: "02",
    title: "SSI Servicios Industriales",
    category: ["Desarrollo Frontend", "Diseño de Interfaz", "Branding"],
    description:
      "Transformación digital completa incluyendo frontend, diseño de interfaz y marca.",
    imageUrl: "/images/projects/banner-ssi.jpg",
    hoverImages: [
      "/images/projects/ssi/1.png",
      "/images/projects/ssi/2.png",
      "/images/projects/ssi/3.png",
      "/images/projects/ssi/4.png",
      "/images/projects/ssi/5.png",
      "/images/projects/ssi/6.png",
    ],
    link: "/work/ssi",
    externalUrl: "https://sotosisrl.com/",
  },
  {
    id: "04",
    title: "Minimal",
    category: ["Diseño Web", "Desarrollo Web"],
    description: "Diseño completo y desarrollo de sitio web.",
    imageUrl: "/images/projects/minimal-banner.webp",
    hoverImages: [],
    link: "/work/minimal",
    externalUrl: "https://www.minimalstudio.ar/",
  },
  {
    id: "05",
    title: "Helpwin",
    category: ["Diseño Web", "Interfaz Móvil", "Diseño de Apps"],
    description: "Diseño de interfaz integral para aplicaciones web y móviles.",
    imageUrl: "/images/projects/banner-help.jpg",
    hoverImages: [
      "/images/projects/help/1.png",
      "/images/projects/help/2.png",
      "/images/projects/help/3.png",
      "/images/projects/help/4.png",
      "/images/projects/help/5.png",
    ],
    link: "/work/helpwin",
    externalUrl: "https://helpwin.com.ar/",
  },
  {
    id: "06",
    title: "GSG",
    category: ["Desarrollo Web", "Diseño Web", "Backoffice"],
    description:
      "Desarrollo completo de sitio web, diseño y backoffice para gestión de productos.",
    imageUrl: "/images/projects/gsg-banner.webp",
    hoverImages: [
      "/images/projects/gsg/1.png",
      "/images/projects/gsg/2.png",
      "/images/projects/gsg/3.png",
      "/images/projects/gsg/4.png",
      "/images/projects/gsg/5.png",
    ],
    link: "/work/gsg",
    externalUrl: "https://gsg-web-v2.vercel.app/",
  },
  {
    id: "07",
    title: "UX/UI",
    category: ["Desarrollo Web", "Diseño Web"],
    description:
      "Desarrollo completo de sitio web, diseño y backoffice para gestión de productos.",
    imageUrl: "/images/projects/ux-banner.jpeg",
    hoverImages: [
      "/images/projects/ux/1.jpeg",
      "/images/projects/ux/2.jpeg",
      "/images/projects/ux/3.jpeg",
    ],
    link: "/work/gsg",
  },
  {
    id: "08",
    title: "Backoffice Contable",
    category: ["Gestión de Datos", "Contabilidad", "Backoffice"],
    description:
      "Sistema integral de gestión para el control de compras, ventas y contabilidad empresarial.",
    imageUrl: "/images/projects/bo-banner.jpeg",
    hoverImages: [
      "/images/projects/bo/1.png",
      "/images/projects/bo/2.png",
      "/images/projects/bo/3.png",
      "/images/projects/bo/4.png",
      "/images/projects/bo/5.png",
      "/images/projects/bo/6.jpeg",
    ],
    link: "/work/backoffice-contable",
  },
];

export const categories = [
  "Todos",
  "Industria",
  "E-commerce Mayorista",
  "Diseño de Interfaz",
  "Desarrollo",
  "Desarrollo Frontend",
  "Branding",
  "Bienes Raíces",
  "Visualización 3D",
  "Desarrollo Web",
  "Diseño Web",
  "Interfaz Móvil",
  "Diseño de Apps",
  "Backoffice",
  "Gestión de Datos",
  "Contabilidad",
];
