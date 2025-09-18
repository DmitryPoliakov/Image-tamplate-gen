import React, { useState } from 'react';
import Button from './Button';
import Loader from './Loader';

interface ImageDisplayProps {
  generatedImage: string;
  onReset: () => void;
  onRetouch: (prompt: string) => void;
  isRetouching: boolean;
  onRevertToOriginal: () => void;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({
  generatedImage,
  onReset,
  onRetouch,
  isRetouching,
  onRevertToOriginal,
}) => {
  const [retouchPrompt, setRetouchPrompt] = useState('');

  const handleRetouchClick = () => {
    if (retouchPrompt.trim()) {
      onRetouch(retouchPrompt);
    } else {
      alert("Пожалуйста, введите инструкцию для ретуши.");
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'generated-image.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gray-800 bg-opacity-50 rounded-lg shadow-2xl">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Image */}
        <div className="relative w-full aspect-square rounded-lg overflow-hidden shadow-lg">
          <img src={generatedImage} alt="Сгенерированное изображение" className="w-full h-full object-cover" />
          {isRetouching && <Loader />}
        </div>

        {/* Controls */}
        <div className="flex flex-col space-y-6">
          <h2 className="text-2xl font-bold text-center text-purple-300">Вот ваше изображение!</h2>

          {/* Retouch Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-200">Улучшить изображение:</h3>
            <textarea
              value={retouchPrompt}
              onChange={(e) => setRetouchPrompt(e.target.value)}
              placeholder="e.g. Сделайте волосы рыжими, добавьте улыбку..."
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-purple-500 focus:border-purple-500 transition"
              rows={3}
              disabled={isRetouching}
            />
            <Button onClick={handleRetouchClick} disabled={isRetouching || !retouchPrompt.trim()}>
              {isRetouching ? 'Улучшение...' : 'Улучшить'}
            </Button>
          </div>

          {/* Mood Change Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-200">Смена настроения:</h3>
            <div className="grid grid-cols-3 gap-3">
              <Button 
                variant="secondary" 
                className="!w-full !py-2 text-sm" 
                disabled={isRetouching}
                onClick={() => onRetouch("Using the existing person, make them have a genuine, happy smile. Do not change their identity, clothes, or the background.")}
              >
                Улыбка
              </Button>
              <Button 
                variant="secondary" 
                className="!w-full !py-2 text-sm"
                disabled={isRetouching}
                onClick={() => onRetouch("Using the existing person, give them a realistic angry expression, like frowning and tense facial muscles. Do not change their identity, clothes, or the background.")}
              >
                Злоба
              </Button>
              <Button 
                variant="secondary" 
                className="!w-full !py-2 text-sm"
                disabled={isRetouching}
                onClick={() => onRetouch("Using the existing person, make them look sad and upset, with a sorrowful expression. Do not change their identity, clothes, or the background.")}
              >
                Расстройство
              </Button>
            </div>
             <Button 
                variant="secondary" 
                className="!w-full !py-2 text-sm mt-3" 
                disabled={isRetouching}
                onClick={onRevertToOriginal}
              >
                Вернуть к оригиналу
              </Button>
          </div>

          {/* Pose Change Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-200">Смена позы:</h3>
            <div className="grid grid-cols-3 gap-3">
               <Button variant="secondary" className="!w-full !py-2 text-sm" disabled={isRetouching} onClick={() => onRetouch("Change the person's pose to sitting. Do not change their identity, clothes, or the background.")}>
                Сидя
              </Button>
              <Button variant="secondary" className="!w-full !py-2 text-sm" disabled={isRetouching} onClick={() => onRetouch("Change the person's pose to standing. Do not change their identity, clothes, or the background.")}>
                Стоя
              </Button>
              <Button variant="secondary" className="!w-full !py-2 text-sm" disabled={isRetouching} onClick={() => onRetouch("Change the camera view to show the person from behind. Do not change their identity, clothes, or the background.")}>
                Сзади
              </Button>
              <Button variant="secondary" className="!w-full !py-2 text-sm" disabled={isRetouching} onClick={() => onRetouch("Change the camera angle to be from above, looking down at the person. Do not change their identity, clothes, or the background.")}>
                Сверху
              </Button>
              <Button variant="secondary" className="!w-full !py-2 text-sm" disabled={isRetouching} onClick={() => onRetouch("Change the camera angle to be from below, looking up at the person. Do not change their identity, clothes, or the background.")}>
                Снизу
              </Button>
            </div>
          </div>


          <div className="border-t border-gray-700 pt-6 space-y-4">
             {/* Download Button */}
            <Button onClick={handleDownload} variant="primary">
              Скачать
            </Button>
            
            {/* Reset Button */}
            <Button onClick={onReset} variant="secondary">
              Начать сначала
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDisplay;