// Runs inside the site renderer. Keep an element's defaults after translation and
// site-wide replacements, before applying any edits specific to its location.
function createPlacements() {
  const records = new WeakMap();
  const selector = 'img[data-clinic-photo], a[href]';
  const shared = {
    '.util':'utility', '.site-header':'header', '.mobile-menu':'menu',
    '.site-footer':'footer', '.action-bar':'actions', '.bkd-ask':'drawer'
  };
  const pageName = document.body.dataset.page;
  const prefix = ({home:'index', mobile:'mobile-clinics'})[pageName] || pageName;

  // Static templates have a fixed structure. Count same-tag siblings within
  // their own section only, so filtering a different grid cannot move a slot.
  function path(node, parent) {
    const parts = [];
    for (let el = node; el !== parent; el = el.parentElement) {
      let index = 1;
      for (let prev = el.previousElementSibling; prev; prev = prev.previousElementSibling)
        if (prev.localName === el.localName) index++;
      parts.unshift(el.localName + index);
    }
    return parts.join('.');
  }

  function keyFor(node, type) {
    // Exclude map controls, the keyboard skip link and links containing
    // details of an individual appointment or callback request.
    if (node.closest('[data-map], .skip-link, [data-booking], .bkd-status, .cb-open')) return;
    for (const [selector, name] of Object.entries(shared)) {
      const root = node.closest(selector);
      if (root) return ['shared', name, type, path(node, root)].join(':');
    }
    const section = node.closest('main > section');
    if (!section) return;
    const slot = (region, id) => [prefix, region, type, id].join(':');
    const person = node.closest('[data-person-id]');
    if (person) return slot('doctor', person.dataset.personId);
    const service = node.closest('[data-service-id]');
    if (service) {
      const role = node.closest('.mini-avatars') ? 'avatar.' + node.dataset.cmsDoctor : 'main';
      return slot('service', service.dataset.serviceId + '.' + role);
    }
    if (node.closest('[data-callback]')) {
      if (type === 'image')
        return slot('callback', (node.matches('.cb-row-face') ? 'result.' : 'faces.') + node.dataset.cmsDoctor);
      const direct = node.closest('.cb-direct');
      if (direct) return slot('callback', path(node, direct));
      return slot('callback', node.matches('.cb-chip') ? 'ask' : 'find');
    }
    const help = node.closest('[data-doc-help]');
    if (help) return slot('help', path(node, help));
    return slot(section.id || path(section, section.parentElement), path(node, section));
  }

  // Edit just the text node. Preserve icons, counters, nested descriptions,
  // and the independent fields on cards that double as links.
  function labelNode(link) {
    const label = link.querySelector('.u-col-go [data-i18n], [data-i18n="cta.readReviews"]')
      || link.querySelector('h3') || link;
    const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      if (text.data.trim() && !text.parentElement.closest('svg, [aria-hidden="true"], [data-icon]')) return text;
    }
    return null;
  }

  function applyTo(node, data, locale) {
    if (!node.isConnected) return;
    const photo = node.localName === 'img';
    // An observer flush may repeat the global image mapping after a redraw.
    // Reassert the local choice without recapturing it as the original.
    if (records.has(node)) {
      const image = photo && data.pictures?.[node.dataset.cmsImage]?.image;
      if (image && node.getAttribute('src') !== 'assets/img/' + image)
        node.setAttribute('src', 'assets/img/' + image);
      return;
    }
    const key = keyFor(node, photo ? 'image' : 'link');
    if (!key) return;
    const undo = [];
    function set(element, attr, value) {
      const old = element.getAttribute(attr);
      if (value === old) return;
      undo.push(() => old === null ? element.removeAttribute(attr) : element.setAttribute(attr, old));
      if (value === null) element.removeAttribute(attr);
      else element.setAttribute(attr, value);
    }
    if (photo) {
      node.dataset.cmsImage = key;
      const image = node.getAttribute('src').split('/').pop();
      records.set(node, {baseline:{image, alt:node.alt}, undo});
      const edit = data.pictures?.[key];
      if (edit?.image) set(node, 'src', 'assets/img/' + edit.image);
      const alt = edit?.alt?.[locale];
      if (typeof alt === 'string') {
        set(node, 'alt', alt);
        const group = node.closest('.s-hero-photo, .doc-wall, .cb-faces');
        if (alt && group) set(group, 'aria-hidden', null);
      }
      return;
    }

    node.dataset.cmsLink = key;
    const text = labelNode(node);
    const href = node.getAttribute('href');
    const baseline = {href, blank:node.target === '_blank', label:text?.data.trim() ?? null};
    records.set(node, {baseline, undo});
    const edit = data.destinations?.[key];
    if (!edit) return;
    if (edit.href && edit.href !== href) {
      set(node, 'href', edit.href);
      // The drawer consults these hints before the new URL's query parameters.
      set(node, 'data-doctor', null);
      set(node, 'data-service', null);
      set(node, 'aria-current', null);
      if (node.matches('[data-svc-nav] [aria-disabled="true"]')) {
        set(node, 'aria-disabled', null);
        set(node, 'tabindex', null);
      }
      if (text) set(node, 'aria-label', null);
    }
    if (typeof edit.blank === 'boolean') {
      set(node, 'target', edit.blank ? '_blank' : null);
      if (edit.blank && !node.relList.contains('noopener'))
        set(node, 'rel', (node.rel + ' noopener').trim());
    }
    const label = edit.labels?.[locale];
    if (text && label) {
      const old = text.data;
      undo.push(() => { text.data = old; });
      text.data = old.replace(old.trim(), () => label);
      if (node.hasAttribute('aria-label')) {
        const doctor = node.closest('[data-person-id]')?.querySelector('h3')?.textContent;
        set(node, 'aria-label', doctor ? label + ' — ' + doctor : label);
      }
    }
  }

  return {
    apply(root, data, locale) {
      if (root.matches?.(selector)) applyTo(root, data, locale);
      for (const node of root.querySelectorAll(selector)) applyTo(node, data, locale);
    },
    describe(node) {
      const record = records.get(node);
      return record ? {...record.baseline} : null;
    },
    reset() {
      for (const node of document.querySelectorAll('[data-cms-image], [data-cms-link]')) {
        records.get(node)?.undo.reverse().forEach(restore => restore());
        records.delete(node);
        delete node.dataset.cmsImage;
        delete node.dataset.cmsLink;
      }
    }
  };
}
