import type { Project } from "./project-types";

import { projectIcfesMaster } from "./projects/project-icfes-master";
import { projectSpidermanBnd } from "./projects/project-spiderman-bnd";
import { projectStarcrypt } from "./projects/project-starcrypt";
import { projectWebMarcadores } from "./projects/project-web-marcadores";
import { projectVideoStudio } from "./projects/project-video-studio";
import { projectWebProsperity } from "./projects/project-web-prosperity";
import { projectWebTodoList } from "./projects/project-web-todo-list";
import { projectComvelzAgency } from "./projects/project-comvelz-agency";
import { projectFvStore } from "./projects/project-fv-store";
import { projectFrontendMentorNextjs } from "./projects/project-frontend-mentor-nextjs";
import { projectFravelzPortfolio } from "./projects/project-fravelz-portfolio";
import { projectNotasHacking } from "./projects/project-notas-hacking";

/** Lista de todos los proyectos del portafolio */
export const projects: Project[] = [
  projectSpidermanBnd,
  projectStarcrypt,
  projectIcfesMaster,
  projectWebMarcadores,
  projectVideoStudio,
  projectNotasHacking,
  projectWebTodoList,
  projectWebProsperity,
  projectFrontendMentorNextjs,
  projectFvStore,
  projectComvelzAgency,
  projectFravelzPortfolio,
];
