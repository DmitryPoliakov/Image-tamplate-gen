import React, { useState, useEffect } from 'react';
import type { Template, TemplateCategory } from '../types';
import Button from './Button';

interface TemplateEditorModalProps {
  template: Template | null;
  onSave: (templateData: Omit<Template, 'id' | 'editable'> & { id?: string }) => void;
  onClose: () => void;
}

const CATEGORIES: TemplateCategory[] = ['Мужские', 'Женские', 'Фэнтези', 'Профессиональные', 'Животные', 'Другое'];

const TemplateEditorModal: React.FC<TemplateEditorModalProps> = ({ template, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState<TemplateCategory>('Другое');
  const [previewImage, setPreviewImage] = useState('');

  useEffect(() => {
    if (template) {
      setTitle(template.title);
      setPrompt(template.prompt);
      setCategory(template.category);
      setPreviewImage(template.previewImage);
    } else {
      setTitle('');
      setPrompt('');
      setCategory('Другое');
      setPreviewImage('');
    }
  }, [template]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !prompt || !previewImage) {
        alert("Пожалуйста, заполните все поля.");
        return;
    }
    onSave({ title, prompt, category, previewImage });
  };

  const inputClasses = "w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-purple-500 focus:border-purple-500 transition";

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-2xl transform transition-all"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-purple-300">
            {template ? 'Редактировать шаблон' : 'Создать новый шаблон'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Название</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClasses}
              placeholder="e.g. В космосе"
              required
            />
          </div>
          
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-1">Промпт для AI</label>
            <textarea
              id="prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className={inputClasses}
              placeholder="e.g. Place the person into an astronaut suit floating in space..."
              required
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">Категория</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as TemplateCategory)}
              className={inputClasses}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="previewImage" className="block text-sm font-medium text-gray-300 mb-1">URL изображения для предпросмотра</label>
            <input
              id="previewImage"
              type="url"
              value={previewImage}
              onChange={(e) => setPreviewImage(e.target.value)}
              className={inputClasses}
              placeholder="https://images.pexels.com/..."
              required
            />
          </div>
          
          <div className="flex justify-end space-x-4 pt-4">
              <Button type="button" variant="secondary" onClick={onClose} className="w-auto">
                Отмена
              </Button>
              <Button type="submit" className="w-auto">
                {template ? 'Сохранить изменения' : 'Создать шаблон'}
              </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TemplateEditorModal;