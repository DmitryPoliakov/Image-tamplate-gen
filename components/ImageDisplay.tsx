import React from 'react';
import Button from './Button';
import Loader from './Loader';

interface ImageDisplayProps {
  generatedImage: string;
  isRetouching: boolean;
  onReset: () => void;
  onRetouch: (prompt: string) => void;
}

const RETOUCH_OPTIONS = [
  {
    name: 'Добавить зернистость',
    prompt: 'Apply a subtle, realistic film grain effect to this image. Do not change the content, colors, or composition of the image in any other way.',
  },
  {
    name: 'Эффект сепии',
    prompt: 'Apply a classic sepia tone filter to this image. Do not change the subjects, composition, or geometry.',
  },
  {
    name: 'Винтажный фильтр',
    prompt: 'Give this image a faded, vintage photograph look, slightly desaturating the colors and adding a warm tint. Do not alter the subjects or the composition.',
  },
  {
    name: 'Черно-белое',
    prompt: 'Convert this image to a high-contrast black and white photograph. Preserve all details. Do not change the composition or subjects.',
  },
  {
    name: 'Повысить контраст',
    prompt: 'Increase the contrast of this image to make the colors pop and the details sharper. Do not change the subjects or the overall composition.',
  },
  {
    name: 'Кинематографичность',
    prompt: 'Apply cinematic color grading to this image, with teal and orange tones, to give it a movie-like feel. Do not change the image content or composition.',
  },
];

const ImageDisplay: React.FC<ImageDisplayProps> = ({ generatedImage, onReset, onRetouch, isRetouching }) => {
  return (
    <div className="w-full mt-8 text-center p-6 bg-gray-800 rounded-lg shadow-xl">
      <h2 className="text-2xl font-bold mb-4 text-purple-300">Ваше новое изображение!</h2>
      <div className="relative w-full max-w-lg mx-auto mb-6 aspect-square rounded-lg overflow-hidden shadow-lg">
        {isRetouching && <Loader />}
        <img
          src={generatedImage}
          alt="Generated result"
          className={`w-full h-full object-contain transition-opacity duration-300 ${isRetouching ? 'opacity-30' : 'opacity-100'}`}
        />
      </div>
      
      {/* Retouch Section */}
      <div className="w-full max-w-2xl mx-auto border-t border-gray-700 pt-6 my-6">
        <h3 className="text-xl font-semibold mb-4 text-purple-300">Финальная ретушь</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {RETOUCH_OPTIONS.map((option) => (
            <Button
              key={option.name}
              variant="secondary"
              onClick={() => onRetouch(option.prompt)}
              disabled={isRetouching}
              className="!py-2"
            >
              {option.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <a
          href={generatedImage}
          download="generated-image.png"
          className="w-full max-w-xs"
        >
          <Button variant="primary">
            Скачать
          </Button>
        </a>
        <Button variant="secondary" onClick={onReset} className="w-full max-w-xs">
          Начать заново
        </Button>
      </div>
    </div>
  );
};

export default ImageDisplay;
