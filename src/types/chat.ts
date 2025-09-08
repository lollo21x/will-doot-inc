export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  status?: 'sending' | 'sent' | 'error';
  images?: string[]; // URLs delle immagini
  generatedImage?: string; // URL dell'immagine generata
  originalPrompt?: string; // Prompt originale per le immagini generate
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export type ModelType = 'gemma-3' | 'will-reasoning' | 'will-coder' | 'image-generator';

export interface ModelInfo {
  id: ModelType;
  name: string;
  description: string;
  apiModel: string;
  multimodal: boolean;
  isImageGenerator?: boolean;
  isReasoning?: boolean;
  isCoder?: boolean;
}