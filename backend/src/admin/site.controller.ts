import { Controller, Get } from '@nestjs/common';
import { DEFAULT_SETTINGS, getSettings } from '../common/settings';

/** Public site settings the website reads: the announcement banner and whether sign-ups are open. */
@Controller('site')
export class SiteController {
  /** GET /v1/site — no sign-in needed */
  @Get()
  async site() {
    try {
      const settings = await getSettings();
      return {
        announcement: settings.announcement.active && settings.announcement.text ? settings.announcement : null,
        signupsOpen: settings.signupsOpen,
      };
    } catch {
      return { announcement: null, signupsOpen: DEFAULT_SETTINGS.signupsOpen };
    }
  }
}
