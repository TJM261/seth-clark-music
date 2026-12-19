import { renderToString } from 'react-dom/server';
import App from './App';
export { routeSeo, injectRouteSeoIntoHtml } from './lib/seo-data';

export function render(url: string): string {
  return renderToString(<App ssrPath={url} />);
}
