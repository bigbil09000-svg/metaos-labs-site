import { Logger } from '@nestjs/common';
import { prisma } from './db';

export type AnnouncementTone = 'info' | 'success' | 'warning';

export interface SiteSettings {
  announcement: { text: string; active: boolean; tone: AnnouncementTone };
  signupsOpen: boolean;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  announcement: { text: '', active: false, tone: 'info' },
  signupsOpen: true,
};

const KEYS = { announcement: 'announcement', signupsOpen: 'signups_open' } as const;
const logger = new Logger('SiteSettings');

/** Settings the admin controls, stored as JSON text in site_settings. */
export async function getSettings(): Promise<SiteSettings> {
  const rows = await prisma.site_settings.findMany();
  const read = (key: string) => {
    const row = rows.find((r) => r.key === key);
    if (!row) return undefined;
    try {
      return JSON.parse(row.value);
    } catch {
      return undefined;
    }
  };
  const announcement = read(KEYS.announcement);
  const signupsOpen = read(KEYS.signupsOpen);
  return {
    announcement: { ...DEFAULT_SETTINGS.announcement, ...(announcement ?? {}) },
    signupsOpen: typeof signupsOpen === 'boolean' ? signupsOpen : DEFAULT_SETTINGS.signupsOpen,
  };
}

export async function saveSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getSettings();
  const next: SiteSettings = {
    announcement: { ...current.announcement, ...(patch.announcement ?? {}) },
    signupsOpen: patch.signupsOpen ?? current.signupsOpen,
  };
  const write = (key: string, value: unknown) =>
    prisma.site_settings.upsert({
      where: { key },
      create: { key, value: JSON.stringify(value) },
      update: { value: JSON.stringify(value) },
    });
  await Promise.all([write(KEYS.announcement, next.announcement), write(KEYS.signupsOpen, next.signupsOpen)]);
  return next;
}

/** Sign-ups stay open if the settings can't be read, so a settings problem never locks people out. */
export async function signupsOpen(): Promise<boolean> {
  try {
    return (await getSettings()).signupsOpen;
  } catch (err: any) {
    logger.warn(`Could not read site settings: ${err?.message ?? err}`);
    return true;
  }
}
