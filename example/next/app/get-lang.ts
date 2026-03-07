import { cookies } from 'next/headers';

export async function getLang(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.get('e25d_lang')?.value ?? 'en';
}
