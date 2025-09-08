import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Zap, Sparkles, Brush, Gauge, Brain, Code } from 'lucide-react';
import { ModelType, ModelInfo } from '../types/chat';

interface ModelSelectorProps {
  currentModel: ModelInfo;
  availableModels: ModelInfo[];
  onSelectModel: (modelId: ModelType) => void;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({
  currentModel,
  availableModels,
  onSelectModel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleModelSelect = (modelId: ModelType) => {
    onSelectModel(modelId);
    setIsOpen(false);
  };

  // Funzione per ottenere il nome display del modello
  const getDisplayName = (model: ModelInfo): string => {
    if (model.id === 'gemma-3') return 'Will';
    if (model.id === 'will-reasoning') return 'Will Reasoning';
    if (model.id === 'will-coder') return 'Will Coder';
    if (model.id === 'image-generator') return 'Will Image Generator';
    return model.name;
  };

  // Funzione per ottenere l'icona del modello
  const getModelIcon = (model: ModelInfo) => {
    if (model.id === 'gemma-3') {
      return <Sparkles className="w-4 h-4 text-[#BF00FF]" />;
    }
    if (model.id === 'will-reasoning') {
      return <Brain className="w-4 h-4 text-[#BF00FF]" />;
    }
    if (model.id === 'will-coder') {
      return <Code className="w-4 h-4 text-[#BF00FF]" />;
    }
    if (model.id === 'image-generator') {
      return <Brush className="w-4 h-4 text-[#BF00FF]" />;
    }
    return <Zap className="w-4 h-4 text-[#BF00FF]" />;
  };

  // Funzione per ottenere il badge del modello
  const getModelBadge = (model: ModelInfo) => {
    if (model.id === 'gemma-3') {
      return (
        <span className="px-2 py-0.5 bg-[#BF00FF]/20 text-[#BF00FF] text-xs rounded-full font-medium">
          Balanced
        </span>
      );
    }
    if (model.id === 'will-reasoning') {
      return (
        <span className="px-2 py-0.5 bg-[#BF00FF]/20 text-[#BF00FF] text-xs rounded-full font-medium">
          Reasoning
        </span>
      );
    }
    if (model.id === 'will-coder') {
      return (
        <span className="px-2 py-0.5 bg-[#BF00FF]/20 text-[#BF00FF] text-xs rounded-full font-medium">
          Coding
        </span>
      );
    }
    if (model.id === 'image-generator') {
      return (
        <span className="px-2 py-0.5 bg-[#BF00FF]/20 text-[#BF00FF] text-xs rounded-full font-medium">
          Image Gen
        </span>
      );
    }
    return null;
  };

  return (
    <div className="relative" ref={dropdownRef} style={{ zIndex: 99999 }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 
          backdrop-blur-md border border-gray-300 dark:border-gray-600 
          rounded-lg hover:bg-gray-50/80 dark:hover:bg-gray-700/80 
          transition-colors text-sm font-medium text-gray-700 dark:text-gray-300
        "
        style={{ outline: 'none', boxShadow: 'none', position: 'relative', zIndex: 99999 }}
      >
        <div className="flex items-center gap-2">
          {getModelIcon(currentModel)}
          <span>{getDisplayName(currentModel)}</span>
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Overlay per catturare i click */}
          <div 
            className="fixed inset-0 bg-transparent" 
            style={{ zIndex: 99998 }}
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Menu */}
          <div 
            className="
              absolute top-full left-0 mt-2 w-96 bg-white dark:bg-gray-800 
              border border-gray-300 dark:border-gray-600 
              rounded-xl shadow-2xl py-2
            "
            style={{ zIndex: 999999 }}
          >
            {availableModels.map((model) => (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                  hover:bg-[#BF00FF]/5 dark:hover:bg-[#BF00FF]/5
                  ${currentModel.id === model.id 
                    ? 'bg-[#BF00FF]/10 dark:bg-[#BF00FF]/10' 
                    : ''
                  }
                `}
                style={{ outline: 'none', boxShadow: 'none' }}
              >
                <div className="flex-shrink-0">
                  {getModelIcon(model)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className={`font-medium ${currentModel.id === model.id ? 'text-[#BF00FF]' : 'text-gray-900 dark:text-white'}`}>
                      {getDisplayName(model)}
                    </h3>
                    <div className="flex-shrink-0">
                      {getModelBadge(model)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {model.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};