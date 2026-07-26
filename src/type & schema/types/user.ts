export enum Permission {
  DASHBOARD = 'Dashboard',
  CONSOLE = 'Console',
  FILEMANAGER = 'Filemanager',
  USERSMANAGER = 'Usersmanager',
}

export interface QuickAction{
  id: number;
  name: string;
  command: string;
  userId: number;
  user: User
}

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  permissions: Permission[];
  isAdmin: boolean;
  quickActions: QuickAction[]
}