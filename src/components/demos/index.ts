import SiteDemo from './SiteDemo.astro';
import ShopDemo from './ShopDemo.astro';
import AppDemo from './AppDemo.astro';
import AiDemo from './AiDemo.astro';

/**
 * Template slug (file name in src/content/templates) → demo component.
 * A template without an entry here shows a "preview coming soon" panel.
 */
export const demos: Record<string, any> = {
  site: SiteDemo,
  shop: ShopDemo,
  app: AppDemo,
  ai: AiDemo,
};
