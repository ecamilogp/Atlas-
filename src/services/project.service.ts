import { getAllProjects, getProjectById, createProject } from '../repositories/project.repository';
import { CreateProjectDto } from '../dto/create-project.dto';

export const getProjects = () => {
  return getAllProjects();
};

export const getProjectByIdService = (id: number) => {
  return getProjectById(id);
};
export const createProjectService = (data: CreateProjectDto) => {
  return createProject(data);
};
