import { Request, Response } from 'express';
import { getProjects, getProjectByIdService } from '../services/project.service';

export const getAllProjects = (req: Request, res: Response) => {
  const projects = getProjects();

  res.status(200).json(projects);
};

export const getProjectById = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Invalid project ID' });
  } else if (id <= 0) {
    return res.status(400).json({ message: 'Project ID must be a positive number' });
  }

  const project = getProjectByIdService(id);

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  res.status(200).json(project);
};
