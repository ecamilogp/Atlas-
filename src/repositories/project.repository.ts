import { CreateProjectDto } from '../dto/create-project.dto';
import { Project } from '../models/project.model';

const projects: Project[] = [
  { id: 1, name: 'Atlas Backend', description: 'Backend principal de Api' },
  { id: 2, name: 'Portal Clientes', description: 'Portal para clientes externos' },
  { id: 3, name: 'Sistema inventario', description: 'Inventario interno' },
];

export const getAllProjects = () => {
  return projects;
};
export const getProjectById = (id: Number) => {
  return projects.find((p) => p.id === id);
};

export const createProject = (data: CreateProjectDto): Project => {
  const newProject: Project = {
    id: projects.length + 1,
    name: data.name,
    description: data.description,
  };
  projects.push(newProject);
  return newProject;
};
