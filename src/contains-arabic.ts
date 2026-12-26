const ARABIC=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g;
const LETTER=/\p{L}/gu;
export function hasArabic(text:string):boolean{return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);}
export function arabicRatio(text:string):number{const letters=text.match(LETTER)?.length??0;if(letters===0)return 0;return (text.match(ARABIC)?.length??0)/letters;}
export function isMostlyArabic(text:string,threshold=0.5):boolean{return arabicRatio(text)>=threshold;}
