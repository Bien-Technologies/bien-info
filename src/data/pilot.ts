export const elevateLanguages = ['English', 'French', 'German', 'Spanish', 'Arabic'];
export const vitalisLanguages = [...elevateLanguages];
const releases:Record<string,boolean> = {
  Hindi:false, Bengali:false, Tamil:false, Telugu:false, Marathi:false, Gujarati:false, Kannada:false,
};
export const pendingLanguages = Object.keys(releases).filter(name => !releases[name]);
export const betaLanguages = Object.keys(releases).filter(name => releases[name] || process.env.NEXT_PUBLIC_REVIEW_GAPS === 'true');
export const listLanguages = (names: string[]) => new Intl.ListFormat('en-GB').format(names);
export const scripts: Record<string, [string, string]> = {
  English: ['en', 'English'], French: ['fr', 'Français'], German: ['de', 'Deutsch'],
  Spanish: ['es', 'Español'], Arabic: ['ar', 'العربية'], Hindi: ['hi', 'हिन्दी'],
  Bengali: ['bn', 'বাংলা'], Tamil: ['ta', 'தமிழ்'], Telugu: ['te', 'తెలుగు'],
  Marathi: ['mr', 'मराठी'], Gujarati: ['gu', 'ગુજરાતી'], Kannada: ['kn', 'ಕನ್ನಡ'],
};

export const review = process.env.NEXT_PUBLIC_REVIEW_GAPS === 'true';
