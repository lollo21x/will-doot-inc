import { ModelInfo, ModelType } from '../types/chat';

export const AVAILABLE_MODELS: ModelInfo[] = [
  {
    id: 'gemma-3',
    name: 'Will',
    description: 'Balanced model with multimodal capabilities for general tasks',
    apiModel: 'google/gemma-3-12b-it:free',
    multimodal: true,
  },
  {
    id: 'will-reasoning',
    name: 'Will Reasoning',
    description: 'Advanced reasoning model that thinks step-by-step before responding',
    apiModel: 'deepseek/deepseek-r1-0528:free',
    multimodal: false,
    isReasoning: true,
  },
  {
    id: 'will-coder',
    name: 'Will Coder',
    description: 'Specialized coding assistant for development tasks and programming',
    apiModel: 'qwen/qwen3-coder:free',
    multimodal: false,
    isCoder: true,
  },
  {
    id: 'image-generator',
    name: 'Will Image Generator',
    description: 'AI-powered image generation from text prompts',
    apiModel: 'pollinations-image',
    multimodal: false,
    isImageGenerator: true,
  },
];

export const getModelById = (id: ModelType): ModelInfo | undefined => {
  return AVAILABLE_MODELS.find(model => model.id === id);
};

export const getDefaultModel = (): ModelType => 'gemma-3';