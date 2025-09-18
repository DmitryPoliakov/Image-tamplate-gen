export type TemplateCategory = 'Мужские' | 'Женские' | 'Фэнтези' | 'Профессиональные' | 'Животные' | 'Другое';

export interface Template {
  id: string;
  category: TemplateCategory;
  title: string;
  prompt: string;
  previewImage: string;
  editable?: boolean;
}
