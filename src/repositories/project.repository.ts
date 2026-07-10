const projects = [
  { id: 1, name: 'Atlas Backend', description: 'Backend principal de Api' },
  { id: 2, name: 'Portal Clientes', description: 'Portal para clientes externos' },
  { id: 3, name: 'Sistema inventario', description: 'Inventario interno' },
];

export const getAllProjects = () => {
  return projects;
};
export const getProjectById = (id: number) => {
  return projects.find((project) => project.id === id);
};
