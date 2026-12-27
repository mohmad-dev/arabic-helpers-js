export function arabicInitials(name:string,max=3):string{return name.trim().split(/\s+/).filter(Boolean).slice(0,max).map(word=>[...word][0]+'.').join(' ');}
export function firstName(name:string):string{return name.trim().split(/\s+/).filter(Boolean)[0]??'';}
