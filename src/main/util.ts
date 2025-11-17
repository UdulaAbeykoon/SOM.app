/* eslint import/prefer-default-export: off */
import { URL } from 'url';
import path from 'path';

export function resolveHtmlPath(htmlFileName: string) {
  if (process.env.NODE_ENV === 'development') {
    const port = process.env.PORT || 1212;
    const url = new URL(`http://localhost:${port}`);
    // webpack-dev-server serves the generated HTML at the root, so requesting
    // /index.html results in a 404 ("Cannot GET /index.html"). Point the dev
    // window at / to let the dev server handle the HTML it keeps in memory.
    url.pathname = '';
    return url.href;
  }
  return `file://${path.resolve(__dirname, '../renderer/', htmlFileName)}`;
}
