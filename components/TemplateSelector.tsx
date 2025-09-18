import React, { useState } from 'react';
import type { Template, TemplateCategory } from '../types';
import Button from './Button';

interface TemplateSelectorProps {
  templates: Template[];
  selectedTemplate: Template | null;
  onSelectTemplate: (template: Template) => void;
  onEditTemplate: (template: Template) => void;
  onCreateTemplate: () => void;
}

const CATEGORIES: TemplateCategory[] = ['Мужские', 'Женские', 'Фэнтези', 'Профессиональные', 'Животные', 'Другое'];

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  templates,
  selectedTemplate,
  onSelectTemplate,
  onEditTemplate,
  onCreateTemplate,
}) => {
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>(CATEGORIES[0]);

  const filteredTemplates = templates.filter(t => t.category === activeCategory);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-purple-300">Шаг 2: Выберите шаблон</h2>
        <Button onClick={onCreateTemplate} variant="secondary" className="!w-auto !py-2">
            Создать свой
        </Button>
      </div>
      
      {/* Category Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeCategory === category
                ? 'bg-purple-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-[24rem] overflow-y-auto pr-2">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`relative rounded-lg overflow-hidden cursor-pointer border-4 transition-all duration-200 aspect-[3/4]
              ${selectedTemplate?.id === template.id ? 'border-purple-500 scale-105' : 'border-transparent hover:border-purple-400'}`
            }
          >
            <img src={template.previewImage} alt={template.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-2">
              <span className="text-white text-sm font-bold leading-tight">{template.title}</span>
            </div>
            {template.editable && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEditTemplate(template);
                }}
                className="absolute top-1 right-1 bg-gray-800 bg-opacity-70 p-1 rounded-full text-white hover:bg-opacity-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;