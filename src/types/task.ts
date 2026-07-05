import { TaskSchemaType } from "../section/task/utils/task-schema";

export type IPriority = | "Rendah" | "Sedang" | "Tinggi";
export type IFilterStatus = | "Semua" | "Aktif" | "Selesai";
export type ICategory = | "Pribadi" | "Kerjaan" | "Belajar" | "Lainnya";

export interface ITask {
  id: string;
  title: string;
  priority: IPriority;
  category: ICategory[];
  done: boolean;
  createdAt: number;
  dueDate?: string; 
}

export interface ITaskFormProps {
  onSubmit: (values: TaskSchemaType) => void;
  onCancel?: () => void;
  submitLabel?: string;
  initialValues?: TaskSchemaType;
}

export interface ITaskCounterProps {
  filter: IFilterStatus;
  total: number;
  active: number;
  done: number;
}

export interface IFilterBarProps {
  filter: IFilterStatus;         
  onFilterChange: (             
    filter: IFilterStatus
  ) => void;                    
}


