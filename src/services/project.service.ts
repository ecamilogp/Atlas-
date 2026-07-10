import { getAllProjects } from '../repositories/project.repository';
import { getProjectById } from '../repositories/project.repository';

export const getProjects = () => {
  return getAllProjects();
};

export const getProjectByIdService = (id: number) => {
  return getProjectById(id);
};
