/** Egyptian national ID (14 digits) structural helpers. No checksum validation. */
export const EGYPTIAN_GOVERNORATES: Record<string, string> = {
  '01': 'Cairo', '02': 'Alexandria', '03': 'Port Said', '04': 'Suez',
  '11': 'Damietta', '12': 'Dakahlia', '13': 'Sharqia', '14': 'Qalyubia',
  '15': 'Kafr El Sheikh', '16': 'Gharbia', '17': 'Monufia', '18': 'Beheira',
  '19': 'Ismailia', '21': 'Giza', '22': 'Beni Suef', '23': 'Fayoum',
  '24': 'Minya', '25': 'Asyut', '26': 'Sohag', '27': 'Qena', '28': 'Aswan',
  '29': 'Luxor', '31': 'Red Sea', '32': 'New Valley', '33': 'Matrouh',
  '34': 'North Sinai', '35': 'South Sinai', '88': 'Abroad',
};

export function normalizeEgyptianId(input: string): string {
  return input.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\s-]/g, '');
}

export function egyptianIdBirthDate(input: string): Date | null {
  const id = normalizeEgyptianId(input);
  if (!/^\d{14}$/.test(id)) return null;
  const century = id[0] === '2' ? 1900 : id[0] === '3' ? 2000 : null;
  if (century === null) return null;
  const year = century + Number(id.slice(1, 3));
  const month = Number(id.slice(3, 5));
  const day = Number(id.slice(5, 7));
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date;
}

export function isValidEgyptianIdFormat(input: string): boolean {
  const id = normalizeEgyptianId(input);
  return /^\d{14}$/.test(id) && egyptianIdBirthDate(id) !== null
    && EGYPTIAN_GOVERNORATES[id.slice(7, 9)] !== undefined;
}

export function egyptianIdGovernorate(input: string): string | null {
  const id = normalizeEgyptianId(input);
  return /^\d{14}$/.test(id) ? EGYPTIAN_GOVERNORATES[id.slice(7, 9)] ?? null : null;
}

export function egyptianIdGovernorateCode(input: string): string | null {
  const id = normalizeEgyptianId(input);
  return /^\d{14}$/.test(id) ? id.slice(7, 9) : null;
}

export function egyptianIdGender(input: string): 'male' | 'female' | null {
  const id = normalizeEgyptianId(input);
  if (!/^\d{14}$/.test(id)) return null;
  return Number(id[12]) % 2 === 1 ? 'male' : 'female';
}

export function egyptianIdAge(input: string, on: Date = new Date()): number | null {
  const birth = egyptianIdBirthDate(input);
  if (!birth) return null;
  let age = on.getUTCFullYear() - birth.getUTCFullYear();
  const beforeBirthday = on.getUTCMonth() < birth.getUTCMonth()
    || (on.getUTCMonth() === birth.getUTCMonth() && on.getUTCDate() < birth.getUTCDate());
  if (beforeBirthday) age -= 1;
  return age;
}

export function isEgyptianIdAdult(input: string, on: Date = new Date()): boolean {
  const age = egyptianIdAge(input, on);
  return age !== null && age >= 18;
}

export function maskEgyptianId(input: string): string {
  const id = normalizeEgyptianId(input);
  return id.length === 14 ? id.slice(0, 3) + '*'.repeat(7) + id.slice(10) : id;
}

export function formatEgyptianId(input: string): string {
  const id = normalizeEgyptianId(input);
  return id.length === 14 ? [id.slice(0, 1), id.slice(1, 7), id.slice(7, 9), id.slice(9)].join(' ') : id;
}

export interface EgyptianIdInfo {
  birthDate: Date; governorate: string; governorateCode: string;
  gender: 'male' | 'female'; age: number;
}

export function parseEgyptianId(input: string, on: Date = new Date()): EgyptianIdInfo | null {
  if (!isValidEgyptianIdFormat(input)) return null;
  return {
    birthDate: egyptianIdBirthDate(input)!,
    governorate: egyptianIdGovernorate(input)!,
    governorateCode: egyptianIdGovernorateCode(input)!,
    gender: egyptianIdGender(input)!,
    age: egyptianIdAge(input, on)!,
  };
}
