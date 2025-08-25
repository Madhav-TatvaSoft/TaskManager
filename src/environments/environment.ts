export const environment = {
  production: false,
  apiBase: 'http://localhost:5099/',
  auth: {
    register: 'Auth/register',
    login: 'Auth/login',
    logout: 'Auth/logout',
    validate: 'Auth/validate',
  },
  tasks: {
    getAll: 'Tasks/getAllTasks',
    create: 'Tasks/createTask',
    update: (id: number) => `Tasks/updateTask/${id}`,
    delete: (id: number) => `Tasks/deleteTask/${id}`,
  },
};
