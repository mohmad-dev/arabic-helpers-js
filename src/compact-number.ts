export function formatCompactArabic(value:number,locale='ar-EG'):string{return new Intl.NumberFormat(locale,{notation:'compact',maximumFractionDigits:1}).format(value);}
export function formatPercentArabic(value:number,locale='ar-EG'):string{return new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:1}).format(value);}
