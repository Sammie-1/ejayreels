// A dropdown drawn in the site's own style, in place of the browser's.
// The real <select> stays in the form as the source of truth (so the form's own code and a
// no-JavaScript visit both keep working); this builds a button and a list on top of it.
// Keyboard: Enter, Space or the arrow keys open it; arrows, Home and End move; typing a letter
// jumps to a match; Enter or Space chooses; Escape or Tab closes.

let openPick: (() => void) | null = null;

export function enhance(select: HTMLSelectElement): HTMLButtonElement {
  const label = select.id ? document.querySelector<HTMLLabelElement>(`label[for="${select.id}"]`) : null;
  const wrap = document.createElement('div');
  wrap.className = 'pick';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pick__button';
  button.id = `${select.id}-button`;
  button.setAttribute('role', 'combobox');
  button.setAttribute('aria-haspopup', 'listbox');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', `${select.id}-list`);
  if (label) {
    label.id ||= `${select.id}-label`;
    button.setAttribute('aria-labelledby', `${label.id} ${button.id}`);
    label.addEventListener('click', (event) => {
      event.preventDefault();
      button.focus();
    });
  }
  const describedBy = select.getAttribute('aria-describedby');
  if (describedBy) button.setAttribute('aria-describedby', describedBy);

  const value = document.createElement('span');
  value.className = 'pick__value';
  const chevron = document.createElement('span');
  chevron.className = 'pick__chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M5.5 9 12 15.5 18.5 9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  button.append(value, chevron);

  const list = document.createElement('ul');
  list.className = 'pick__list';
  list.id = `${select.id}-list`;
  list.setAttribute('role', 'listbox');
  list.tabIndex = -1;
  list.hidden = true;
  if (label) list.setAttribute('aria-labelledby', label.id);

  const items = [...select.options].map((option, i) => {
    const item = document.createElement('li');
    item.className = 'pick__option';
    item.id = `${select.id}-option-${i}`;
    item.setAttribute('role', 'option');
    item.dataset.value = option.value;
    item.textContent = option.textContent;
    if (option.value === '') item.classList.add('is-placeholder');
    list.append(item);
    return item;
  });

  let active = 0;
  let typed = '';
  let typedTimer: number | undefined;

  const sync = () => {
    const index = Math.max(0, select.selectedIndex);
    value.textContent = select.options[index]?.textContent ?? '';
    button.classList.toggle('is-placeholder', select.value === '');
    items.forEach((item, i) => item.setAttribute('aria-selected', String(i === index)));
  };

  const setActive = (index: number) => {
    active = Math.max(0, Math.min(items.length - 1, index));
    items.forEach((item, i) => item.classList.toggle('is-active', i === active));
    button.setAttribute('aria-activedescendant', items[active].id);
    items[active].scrollIntoView({ block: 'nearest' });
  };

  const isOpen = () => !list.hidden;

  const close = () => {
    if (!isOpen()) return;
    list.hidden = true;
    wrap.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.removeAttribute('aria-activedescendant');
    if (openPick === close) openPick = null;
  };

  const open = () => {
    if (isOpen()) return;
    openPick?.();
    openPick = close;
    list.hidden = false;
    wrap.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    setActive(Math.max(0, select.selectedIndex));
  };

  const choose = (index: number) => {
    if (select.selectedIndex !== index) {
      select.selectedIndex = index;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    sync();
    close();
  };

  button.addEventListener('click', () => (isOpen() ? close() : open()));

  list.addEventListener('click', (event) => {
    const item = (event.target as HTMLElement).closest<HTMLElement>('.pick__option');
    if (!item) return;
    choose(items.indexOf(item));
    button.focus();
  });

  list.addEventListener('pointermove', (event) => {
    const item = (event.target as HTMLElement).closest<HTMLElement>('.pick__option');
    if (item && items.indexOf(item) !== active) setActive(items.indexOf(item));
  });

  // Keep focus on the button when the list is pressed, so the field does not count as left.
  list.addEventListener('pointerdown', (event) => event.preventDefault());

  button.addEventListener('keydown', (event) => {
    const { key } = event;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen()) open();
      else setActive(active + (key === 'ArrowDown' ? 1 : -1));
    } else if (key === 'Home' || key === 'End') {
      if (!isOpen()) return;
      event.preventDefault();
      setActive(key === 'Home' ? 0 : items.length - 1);
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (isOpen()) choose(active);
      else open();
    } else if (key === 'Escape') {
      if (isOpen()) {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
    } else if (key === 'Tab') {
      close();
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      // Type to find: letters typed within half a second build one search.
      typed += key.toLowerCase();
      window.clearTimeout(typedTimer);
      typedTimer = window.setTimeout(() => (typed = ''), 500);
      const match = items.findIndex((item) => !item.classList.contains('is-placeholder') && item.textContent!.toLowerCase().startsWith(typed));
      if (match >= 0) {
        if (isOpen()) setActive(match);
        else choose(match);
      }
    }
  });

  // Leaving the field: close it and let the form's own blur check run on the real select.
  wrap.addEventListener('focusout', (event) => {
    if (wrap.contains(event.relatedTarget as Node | null)) return;
    close();
    select.dispatchEvent(new Event('blur'));
  });

  document.addEventListener('pointerdown', (event) => {
    if (isOpen() && !wrap.contains(event.target as Node)) close();
  });

  select.addEventListener('change', sync);

  select.before(wrap);
  wrap.append(button, list, select);
  select.classList.add('pick__native');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  sync();
  return button;
}
