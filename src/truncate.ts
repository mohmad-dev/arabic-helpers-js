function graphemes(text:string):string[]{return text.match(/\P{M}\p{M}*|\p{M}+/gu)??[];}
export function truncateArabic(text:string,maxLength:number,ellipsis='…'):string{if(maxLength<1)throw new RangeError('maxLength must be at least 1');const parts=graphemes(text);if(parts.length<=maxLength)return text;if(maxLength===1)return ellipsis;return parts.slice(0,maxLength-1).join('').trimEnd()+ellipsis;}
export function graphemeLength(text:string):number{return graphemes(text).length;}
