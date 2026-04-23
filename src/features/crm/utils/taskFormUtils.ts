export const formatTimeRemaining = (seconds: number): string => {
  if (seconds < 60) return `${Math.ceil(seconds)} сек`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.ceil(seconds % 60);
  if (remainingSeconds === 0) return `${minutes} мин`;
  return `${minutes} мин ${remainingSeconds} сек`;
};

export type TaskFormState = {
  title: string;
  description: string;
  urgency: 'urgent' | 'notUrgent';
  importance: 'important' | 'notImportant';
  colorTag: string;
  subtasks: Array<{ title: string; completed: boolean }>;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  category: string;
  categories: string[];
  taskCategory: 'work' | 'personal';
  leadId: string;
  clientName: string;
  phone: string;
  email: string;
  taskType: 'standard' | 'call' | 'meeting' | undefined;
  reminders: string[];
};

export const createInitialTaskFormState = (): TaskFormState => ({
  title: '',
  description: '',
  urgency: 'urgent',
  importance: 'important',
  colorTag: 'none',
  subtasks: [],
  startDate: '',
  startTime: '09:00',
  endDate: '',
  endTime: '19:00',
  category: 'Личные дела',
  categories: [],
  taskCategory: 'work',
  leadId: '',
  clientName: '',
  phone: '',
  email: '',
  taskType: undefined,
  reminders: ['За 1 час', 'За 15 минут'],
});

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const excelColorPalette = [
  '#FFFFFF', '#000000', '#EEECE1', '#1F497D', '#4F81BD', '#C0504D', '#9BBB59', '#8064A2', '#4BACC6', '#F79646',
  '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF', '#800000', '#008000', '#008080', '#000080', '#800080',
  '#808000', '#C0C0C0', '#808080', '#9999FF', '#993366', '#FFFFCC', '#CCFFFF', '#660066', '#FF8080', '#0066CC',
  '#CCCCFF', '#00CCFF', '#CCFFCC', '#FFFF99', '#99CCFF', '#FF99CC', '#CC99FF', '#FFCC99', '#3366FF', '#33CCCC',
  '#99CC00', '#FFCC00', '#FF9900', '#FF6600', '#666699', '#969696', '#003366', '#339966', '#003300', '#333300',
  '#993300', '#333399', '#333333',
];
