/**
 * Estimator settings for /hire. Template base prices live in src/content/templates/*.md.
 * All amounts are NT$. These are starting points shown to visitors as a rough range.
 */
export const pricing = {
  /** Pages included in every template's base price */
  includedPages: 5,
  /** Price per page beyond includedPages */
  pagePrice: 3000,
  /** The upper end of the range is the estimate times this factor */
  rangeFactor: 1.3,
  features: [
    { id: 'i18n', label: '多語系', price: 15000, weeks: 0.5 },
    { id: 'admin', label: '後台管理', price: 25000, weeks: 1 },
    { id: 'auth', label: '會員登入', price: 15000, weeks: 0.5 },
    { id: 'pay', label: '金流串接', price: 20000, weeks: 1 },
    { id: 'seo', label: 'SEO 設定', price: 8000, weeks: 0.5 },
    { id: 'care', label: '上線後維護', price: 10000, weeks: 0 },
  ],
};

export const contactEmail = 'dennis911202@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/dennis911202';
