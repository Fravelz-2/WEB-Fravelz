import type { Project } from "../project-types";
import { webs } from "@/lib/webs";
import comvelzImg from "@/assets/images-projects/comvelz-agency/index.webp";
import image2 from "@/assets/images-projects/comvelz-agency/image2.webp";
import image3 from "@/assets/images-projects/comvelz-agency/image3.webp";
import image4 from "@/assets/images-projects/comvelz-agency/image4.webp";
import image5 from "@/assets/images-projects/comvelz-agency/image5.webp";
import image6 from "@/assets/images-projects/comvelz-agency/image6.webp";

export const projectComvelzAgency: Project = {
  slug: "comvelz-agency",
  title: {
    es: "Comvelz Agency",
    en: "Comvelz Agency",
    ru: "Comvelz Agency",
    zh: "Comvelz Agency",
  },
  shortDescription: {
    es:
      "Landing de una sola página de una agencia de desarrollo web, agentes de IA y UI, con " +
      "planes en USD. Quedó como proyecto y plantilla: no funcionó como negocio.",
    en:
      "One-page landing for a web development, AI agents, and UI agency, with USD plans. " +
      "It remains a project and template: it did not work as a business.",
    ru:
      "Одностраничный лендинг агентства веб-разработки, ИИ-агентов и UI с тарифами в USD. " +
      "Остался проектом и шаблоном: как бизнес не заработал.",
    zh: "网页开发、AI 智能体与 UI 机构的单页落地页，含美元套餐。现作为项目与模板保留：未能作为业务运转。",
  },
  featuredImage: comvelzImg,
  screenshots: [image2, image3, image4, image5, image6],
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide"],
  category: "frontend",
  demoUrl: webs.comvelzAgency,
  githubUrl: "https://github.com/Fravelz-2/comvelz-agency",
  featured: false,
  year: 2026,
  inDevelopment: false,
  honesty: ["lab", "terminado"],
  fullDescription: {
    es:
      "Landing de una página para Comvelz, una agencia pensada para desarrollo web, agentes de IA, " +
      "UI y estrategia. Tiene hero, servicios, tres planes con precios en USD (Landing, Sitio " +
      "corporativo y E-commerce) con su detalle y mantenimiento, sección «Sobre nosotros», una " +
      "galería de proyectos aún en preparación y un llamado a contacto por correo. Paleta crema y " +
      "oliva. La construí en serio, pero problemas ajenos al código impidieron que funcionara como " +
      "negocio: hoy es un proyecto y una plantilla. No hay operación detrás de la página y no " +
      "prometo servicios desde ella.",
    en:
      "One-page landing for Comvelz, an agency meant for web development, AI agents, UI, and " +
      "strategy. It has a hero, services, three plans priced in USD (Landing, Corporate site, and " +
      "E-commerce) with details and maintenance, an “About us” section, a projects gallery still " +
      "in preparation, and an email contact call to action. Cream and olive palette. I built it " +
      "seriously, but problems outside the code kept it from working as a business: today it is " +
      "a project and a template. There is no operation behind the page and I do not promise " +
      "services from it.",
    ru:
      "Одностраничный лендинг Comvelz — агентства веб-разработки, ИИ-агентов, UI и стратегии. " +
      "Hero, услуги, три тарифа в USD (Landing, Корпоративный сайт, E-commerce) с описанием и " +
      "поддержкой, раздел «О нас», галерея проектов в подготовке и призыв связаться по почте. " +
      "Палитра: кремовый и оливковый. Сделан всерьёз, но причины вне кода не дали ему работать как " +
      "бизнесу: сейчас это проект и шаблон. За страницей нет работающего бизнеса, и я не " +
      "обещаю с неё услуги.",
    zh:
      "Comvelz 的单页落地页，定位为网页开发、AI 智能体、UI 与策略机构。包含首屏、服务、" +
      "三档美元套餐（Landing、企业站、电商）及维护说明、“关于我们”、筹备中的项目展示与邮件联系入口。" +
      "奶油与橄榄色配色。我认真做了它，但代码之外的问题让它没能作为业务运转：现在是项目与模板。" +
      "页面背后没有实际运营，我也不通过它承诺服务。",
  },
  whatILearned: {
    es: [
      "Estructurar una landing de una página en secciones reutilizables",
      "Presentar planes y precios en USD con detalle sin saturar la página",
      "Dejar claro el alcance real de un proyecto: plantilla, no negocio",
    ],
    en: [
      "Structure a one-page landing into reusable sections",
      "Present plans and USD prices with detail without overloading the page",
      "State a project's real scope clearly: template, not a business",
    ],
    ru: [
      "Собирать лендинг из переиспользуемых секций",
      "Показывать тарифы и цены в USD с деталями, не перегружая страницу",
      "Честно обозначать реальный масштаб проекта: шаблон, а не бизнес",
    ],
    zh: ["把单页落地页拆成可复用的区块", "清晰展示美元套餐与价格，又不让页面过载", "如实说明项目范围：模板，而非业务"],
  },
  technicalDetails: {
    es: [
      "Next.js 16 (App Router), React 19, TypeScript",
      "Tailwind CSS 4 y Lucide",
      "Secciones: hero, servicios, planes, sobre nosotros, proyectos y contacto",
      "Planes con detalle en diálogo y solicitud por enlace de correo",
    ],
    en: [
      "Next.js 16 (App Router), React 19, TypeScript",
      "Tailwind CSS 4 and Lucide",
      "Sections: hero, services, plans, about, projects, and contact",
      "Plans with detail dialog and request by email link",
    ],
    ru: [
      "Next.js 16 (App Router), React 19, TypeScript",
      "Tailwind CSS 4 и Lucide",
      "Секции: hero, услуги, тарифы, о нас, проекты и контакт",
      "Тарифы с диалогом деталей и заявкой по ссылке на почту",
    ],
    zh: [
      "Next.js 16（App Router）、React 19、TypeScript",
      "Tailwind CSS 4 与 Lucide",
      "区块：首屏、服务、套餐、关于、项目与联系",
      "套餐带详情弹窗，通过邮件链接提交申请",
    ],
  },
  extraInfo: {
    es: ["Proyecto y plantilla, no un producto. No hay operación detrás de la página."],
    en: ["A project and template, not a product. There is no operation behind the page."],
    ru: ["Проект и шаблон, а не продукт. За страницей нет работающего бизнеса."],
    zh: ["项目与模板，而非产品。页面背后没有实际运营。"],
  },
};
