export const quoteSans='"HT Quote Sans", Arial, sans-serif';
export const quoteSerif='"HT Quote Serif", Georgia, serif';
export async function loadQuoteFonts(){
 if(!globalThis.document?.fonts?.load)return;
 await Promise.all(['400 16px "HT Quote Sans"','700 16px "HT Quote Sans"','700 28px "HT Quote Serif"'].map(font=>document.fonts.load(font)));
}
export function formatQuoteDate(value){
 if(!value)return 'To be confirmed';
 const d=new Date(value+'T00:00:00Z');
 return Number.isFinite(d.valueOf())?d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}):String(value);
}
export function quoteToday(){
 return new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
}
