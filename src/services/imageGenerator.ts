export const generateImage = async (prompt: string): Promise<string> => {
  try {
    // Converti il prompt nel formato richiesto (spazi -> trattini, caratteri speciali rimossi)
    const formattedPrompt = prompt
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Rimuovi caratteri speciali tranne spazi e trattini
      .replace(/\s+/g, '-') // Sostituisci spazi con trattini
      .replace(/-+/g, '-') // Rimuovi trattini multipli
      .replace(/^-|-$/g, ''); // Rimuovi trattini all'inizio e alla fine
    
    // Costruisci l'URL dell'API Pollinations - NON usare encodeURIComponent
    const imageUrl = `https://image.pollinations.ai/prompt/${formattedPrompt}`;
    
    console.log('🎨 Generating image with prompt:', formattedPrompt);
    console.log('🔗 Image URL:', imageUrl);
    
    return imageUrl;
  } catch (error) {
    console.error('Error generating image:', error);
    throw new Error('Failed to generate image. Please try again.');
  }
};