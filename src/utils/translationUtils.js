import translations from '../data/translations';

export const getTranslation = (key, lang = 'en') => {
  const keys = key.split('.');
  let result = translations[lang];
  
  for (const k of keys) {
    if (result && result[k] !== undefined) {
      result = result[k];
    } else {
      // Fallback to English if translation not found
      result = translations.en;
      for (const fallbackKey of keys) {
        if (result && result[fallbackKey] !== undefined) {
          result = result[fallbackKey];
        } else {
          return key; // Return key as fallback
        }
      }
      return result;
    }
  }
  
  return result || key;
};

export const t = (key, lang) => getTranslation(key, lang);
