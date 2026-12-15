import { articlePath, upiArticle } from './content/awareness';
export function matchRoute(pathname: string) {
  switch (pathname) {
    case '/':
      return 'home';
    case '/scan':
      return 'scan';
    case '/scan/result':
      return 'result';
    case '/awareness':
      return 'awareness';
    case articlePath(upiArticle):
      return 'article';
    case '/privacy':
      return 'privacy';
    case '/about':
      return 'about';
    default:
      return 'not-found';
  }
}

export function internalDestination(
  event: Pick<
    MouseEvent,
    | 'button'
    | 'altKey'
    | 'ctrlKey'
    | 'metaKey'
    | 'shiftKey'
    | 'defaultPrevented'
  >,
  link: HTMLAnchorElement,
): URL | null {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    link.hasAttribute('download') ||
    (link.target && link.target !== '_self')
  )
    return null;
  const url = new URL(link.href);
  if (
    url.origin !== window.location.origin ||
    matchRoute(url.pathname) === 'not-found' ||
    url.search ||
    (url.hash !== '' && (url.pathname !== '/' || url.hash !== '#how-it-works'))
  )
    return null;
  return url;
}
