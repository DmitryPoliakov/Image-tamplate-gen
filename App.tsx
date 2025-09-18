import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import TemplateSelector from './components/TemplateSelector';
import ImageDisplay from './components/ImageDisplay';
import Loader from './components/Loader';
import TemplateEditorModal from './components/TemplateEditorModal';
import { generateImageFromTemplate, retouchImage } from './services/geminiService';
import type { Template } from './types';

// Let's create some initial templates.
const INITIAL_TEMPLATES: Template[] = [
    {
      id: 'male-1',
      category: 'Мужские',
      title: 'Астронавт',
      prompt: 'Change the person\'s clothing into a realistic astronaut suit.',
      previewImage: 'https://images.pexels.com/photos/1274260/pexels-photo-1274260.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'male-2',
      category: 'Мужские',
      title: 'Бизнесмен',
      prompt: 'Replace the person\'s current clothes with a sharp, modern business suit.',
      previewImage: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-1',
      category: 'Женские',
      title: 'Королева',
      prompt: 'Change the person\'s clothing into an elegant, regal gown.',
      previewImage: 'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-2',
      category: 'Женские',
      title: 'Ученая',
      prompt: 'Dress the person in a white lab coat.',
      previewImage: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-3',
      category: 'Женские',
      title: 'Воительница',
      prompt: 'Replace the current clothing with detailed, fantasy-style leather armor.',
      previewImage: 'https://images.pexels.com/photos/1129413/pexels-photo-1129413.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-4',
      category: 'Женские',
      title: 'Киберпанк',
      prompt: 'Add subtle cybernetic implants to the person\'s face in a cyberpunk style.',
      previewImage: 'https://images.pexels.com/photos/7319106/pexels-photo-7319106.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-5',
      category: 'Женские',
      title: 'Пляжный образ',
      prompt: 'Change the background to a beautiful tropical beach at sunset.',
      previewImage: 'https://images.pexels.com/photos/1321909/pexels-photo-1321909.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
     {
      id: 'female-6',
      category: 'Женские',
      title: 'Арт-студия',
      prompt: 'Change the background to a bright art studio filled with canvases and paint.',
      previewImage: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-7',
      category: 'Женские',
      title: 'Неоновый портрет',
      prompt: 'Add vibrant neon colored light reflections to the person\'s face and clothes.',
      previewImage: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 'female-8',
      category: 'Женские',
      title: 'Сказочный лес',
      prompt: 'Change the background to a magical, enchanted forest.',
      previewImage: 'https://images.pexels.com/photos/1528640/pexels-photo-1528640.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        id: 'fantasy-1',
        category: 'Фэнтези',
        title: 'Эльф',
        prompt: 'Carefully edit the person\'s ears to be pointed, like an elf.',
        previewImage: 'https://images.pexels.com/photos/1039886/pexels-photo-1039886.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        id: 'professional-1',
        category: 'Профессиональные',
        title: 'Доктор',
        prompt: 'Dress the person in a doctor\'s white coat.',
        previewImage: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        id: 'animal-1',
        category: 'Животные',
        title: 'С собакой',
        prompt: 'Add a friendly golden retriever sitting next to the person.',
        previewImage: 'https://images.pexels.com/photos/406014/pexels-photo-406014.jpeg?auto=compress&cs=tinysrgb&w=600',
    }
];

const App: React.FC = () => {
  const [userImage, setUserImage] = useState<File | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [originalGeneratedImage, setOriginalGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRetouching, setIsRetouching] = useState(false);

  const [templates, setTemplates] = useState<Template[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

  // Load templates from localStorage on mount
  useEffect(() => {
    try {
      const storedTemplates = localStorage.getItem('ai-image-templates');
      if (storedTemplates) {
        setTemplates(JSON.parse(storedTemplates));
      } else {
        setTemplates(INITIAL_TEMPLATES);
      }
    } catch (error) {
      console.error("Failed to load templates from localStorage", error);
      setTemplates(INITIAL_TEMPLATES);
    }
  }, []);

  // Save templates to localStorage whenever they change
  useEffect(() => {
    try {
        localStorage.setItem('ai-image-templates', JSON.stringify(templates));
    } catch(error) {
        console.error("Failed to save templates to localStorage", error);
    }
  }, [templates]);


  const handleTemplateSelect = async (template: Template) => {
    setSelectedTemplate(template);

    if (!userImage) {
      alert("Пожалуйста, сначала загрузите ваше фото.");
      return;
    }

    // Add instruction for natural skin texture to every prompt.
    const naturalnessPromptSuffix = " Ensure the person's face is rendered with photorealistic detail, including natural skin texture and pores. Avoid a plastic or overly airbrushed appearance.";
    const finalPrompt = template.prompt + naturalnessPromptSuffix;

    setIsLoading(true);
    setGeneratedImage(null);
    setOriginalGeneratedImage(null);
    const result = await generateImageFromTemplate(userImage, finalPrompt);
    if (result) {
      setGeneratedImage(result);
      setOriginalGeneratedImage(result);
    }
    setIsLoading(false);
  };

  const handleReset = () => {
    setUserImage(null);
    setSelectedTemplate(null);
    setGeneratedImage(null);
    setOriginalGeneratedImage(null);
  };

  const handleRetouch = async (prompt: string) => {
    if (!generatedImage) return;
    setIsRetouching(true);
    const result = await retouchImage(generatedImage, prompt);
    if (result) {
      setGeneratedImage(result);
    }
    setIsRetouching(false);
  };
  
  const handleRevertToOriginal = () => {
    if (originalGeneratedImage) {
        setGeneratedImage(originalGeneratedImage);
    }
  };

  const handleSaveTemplate = (templateData: Omit<Template, 'id' | 'editable'> & { id?: string }) => {
    if (editingTemplate) {
      // Editing existing
      const updatedTemplates = templates.map(t =>
        t.id === editingTemplate.id ? { ...editingTemplate, ...templateData } : t
      );
      setTemplates(updatedTemplates);
    } else {
      // Creating new
      const newTemplate: Template = {
        ...templateData,
        id: `custom-${Date.now()}`,
        editable: true,
      };
      setTemplates([...templates, newTemplate]);
    }
    setIsModalOpen(false);
    setEditingTemplate(null);
  };

  const openCreateModal = () => {
    setEditingTemplate(null);
    setIsModalOpen(true);
  };

  const openEditModal = (template: Template) => {
    if(template.editable) {
        setEditingTemplate(template);
        setIsModalOpen(true);
    }
  };


  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <Header />

        {generatedImage ? (
          <ImageDisplay
            generatedImage={generatedImage}
            onReset={handleReset}
            onRetouch={handleRetouch}
            isRetouching={isRetouching}
            onRevertToOriginal={handleRevertToOriginal}
          />
        ) : (
          <div className="relative max-w-4xl mx-auto p-8 bg-gray-800 bg-opacity-50 rounded-lg shadow-2xl space-y-8">
            {isLoading && <Loader />}
            <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                  <ImageUploader onImageChange={setUserImage} />
                  <div>
                    <TemplateSelector
                      templates={templates}
                      selectedTemplate={selectedTemplate}
                      onSelectTemplate={handleTemplateSelect}
                      onCreateTemplate={openCreateModal}
                      onEditTemplate={openEditModal}
                    />
                    {userImage && !selectedTemplate && (
                      <p className="text-sm text-purple-300 mt-3 animate-pulse">
                        ↑ Отлично! Теперь просто выберите шаблон для начала генерации.
                      </p>
                    )}
                    {!userImage && (
                       <p className="text-sm text-gray-400 mt-3">
                        ↑ Сначала загрузите фото, затем выберите шаблон.
                      </p>
                    )}
                  </div>
              </div>
            </div>
          </div>
        )}

        {isModalOpen && (
          <TemplateEditorModal
            template={editingTemplate}
            onSave={handleSaveTemplate}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </main>
    </div>
  );
};

export default App;