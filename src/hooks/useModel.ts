import { useState, useEffect } from 'react';
import { ModelType, ModelInfo } from '../types/chat';
import { AVAILABLE_MODELS, getDefaultModel } from '../services/models';

const MODEL_STORAGE_KEY = 'will-ai-selected-model';

export const useModel = (onModelChange?: () => void) => {
  const [selectedModel, setSelectedModel] = useState<ModelType>(() => {
    try {
      const saved = localStorage.getItem(MODEL_STORAGE_KEY);
      if (saved && AVAILABLE_MODELS.some(m => m.id === saved)) {
        return saved as ModelType;
      }
      return getDefaultModel();
    } catch (error) {
      console.error('Error loading Will AI selected model:', error);
      return getDefaultModel();
    }
  });

  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(MODEL_STORAGE_KEY, selectedModel);
    } catch (error) {
      console.error('Error saving Will AI selected model:', error);
    }
  }, [selectedModel]);

  const currentModel: ModelInfo = AVAILABLE_MODELS.find(m => m.id === selectedModel) || AVAILABLE_MODELS[1]; // Default to Will (gemma-3)

  const selectModel = (modelId: ModelType) => {
    if (modelId !== selectedModel) {
      setSelectedModel(modelId);
      
      // Don't trigger new chat on first load
      if (!isFirstLoad && onModelChange) {
        onModelChange();
      }
    }
    
    if (isFirstLoad) {
      setIsFirstLoad(false);
    }
  };

  return {
    selectedModel,
    currentModel,
    availableModels: AVAILABLE_MODELS,
    selectModel,
  };
};