const collator=new Intl.Collator('ar',{sensitivity:'base',numeric:true});
export function compareArabic(a:string,b:string):number{return collator.compare(a,b);}
export function sortArabic(values:readonly string[]):string[]{return[...values].sort(compareArabic);}
export function sortByArabic<T>(items:readonly T[],key:(item:T)=>string):T[]{return[...items].sort((a,b)=>compareArabic(key(a),key(b)));}
