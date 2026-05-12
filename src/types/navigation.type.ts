import {Task} from './task.type';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  TaskList: undefined;
  AddTask: {category?: 'penting' | 'biasa'};
  EditTask: {task: Task};
};
