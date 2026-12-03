/* Keep a visitor's selected homepage and language throughout the shared clinic pages. */
(function () {
  'use strict';

  const bundle = new URL('../', document.currentScript.src);
  const clinic = new URL('clinic/', bundle);
  const homes = new Map([
    ['first-visit', 'first-visit/'],
    ['community', 'community/'],
    ['care-index', 'care-index/'],
    ['doorways', 'play/doorways/'],
    ['album', 'play/album/'],
    ['visit-path', 'play/visit-path/']
  ]);
  const languages = ['en', 'ru', 'ky'];
  const current = new URL(location.href);
  const inClinic = current.href.startsWith(clinic.href);
  const conceptFromUrl = current.searchParams.get('concept');
  const activeHome = [...homes].find(([name, directory]) => inClinic
    ? name === conceptFromUrl
    : current.href.startsWith(new URL(directory, bundle).href));
  const [concept, directory = ''] = activeHome || [];

  function homeUrl() {
    return new URL(directory + 'index.html', bundle);
  }

  if (inClinic && /\/(?:index\.html)?$/.test(current.pathname)) {
    const destination = homeUrl();
    const language = current.searchParams.get('lang');
    if (languages.includes(language)) destination.searchParams.set('lang', language);
    destination.hash = current.hash;
    location.replace(destination.href);
    return;
  }

  function updateLink(link) {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const target = new URL(href, document.baseURI);
    const isClinicLink = target.href.startsWith(clinic.href);
    const isHomeLink = inClinic && target.pathname === homeUrl().pathname && target.origin === bundle.origin;
    if (!isClinicLink && !isHomeLink) return;

    if (isClinicLink && /\/(?:index\.html)?$/.test(target.pathname)) {
      target.pathname = homeUrl().pathname;
      target.searchParams.delete('concept');
    } else if (isClinicLink && concept) {
      target.searchParams.set('concept', concept);
    }
    const language = document.documentElement.lang;
    if (languages.includes(language)) target.searchParams.set('lang', language);
    if (link.href !== target.href) link.href = target.href;
  }

  function updateTree(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches('a[href]')) updateLink(node);
    node.querySelectorAll('a[href]').forEach(updateLink);
  }

  updateTree(document.documentElement);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.attributeName === 'lang') {
        updateTree(document.documentElement);
      } else if (record.type === 'attributes') {
        if (record.target.matches('a[href]')) updateLink(record.target);
      } else {
        record.addedNodes.forEach(updateTree);
      }
    }
  });
  observer.observe(document.documentElement, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['lang', 'href']
  });
  function updateOnActivation(event) {
    const link = event.target.closest && event.target.closest('a[href]');
    if (link) updateLink(link);
  }
  document.addEventListener('click', updateOnActivation, true);
  document.addEventListener('auxclick', updateOnActivation, true);
})();
