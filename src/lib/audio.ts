export const playText = (text: string, lang = 'zh-CN') => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.8; // Slightly slower for learning
    window.speechSynthesis.speak(utterance);
  } else {
    console.error('Text-to-speech not supported.');
  }
};
