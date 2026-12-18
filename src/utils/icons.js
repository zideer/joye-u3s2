const svg = (body, { viewBox = '0 0 24 24', filled = false } = {}) => `<svg class="icon" viewBox="${viewBox}" aria-hidden="true" focusable="false" ${filled ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}>${body}</svg>`;

export const icons = {
  clover: (options) =>
    svg(
      '<path d="M12 12c-4.6-1.3-6.6-3.3-5.9-5.7C6.7 4 9.4 3.6 11 6.3c.4.7.7 1.5.9 2.4.2-3.3 1.9-5 4-4.6 2.2.4 3.2 2.8 2 4.6-1 1.5-3 2.4-5.9 3.3Z"/><path d="M12 12c1.3-3.9 3.3-5.6 5.5-4.9 2.2.7 2.7 3.1.5 4.6-1.3.9-3.2 1.5-6 1.7Z"/><path d="M12 12c3.9 1.3 5.6 3.3 4.9 5.5-.7 2.2-3.1 2.7-4.6.5-.9-1.3-1.4-3.2-1.6-6Z"/><path d="M12 12c-3.9 1.3-5.6 3.3-4.9 5.5.7 2.2 3.1 2.7 4.6.5.9-1.3 1.4-3.2 1.6-6Z"/><path d="M12 12v8"/>',
      options
    ),
  logo: (options) =>
    svg(
      '<path d="M966.763321 639.974999a83.907292 83.907292 0 0 0 23.13187-146.109076l-203.628672-155.039342-5.705448-255.938946A83.969308 83.969308 0 0 0 648.684607 15.7556l-210.388387 145.798997L193.17902 87.879902a83.814268 83.814268 0 0 0-83.597213 21.085351 83.845276 83.845276 0 0 0-21.023335 83.504189L162.171152 437.648658 16.372155 648.037045a83.9383 83.9383 0 0 0 67.225058 131.814448l255.87693 5.736456 155.039342 203.690687a83.9383 83.9383 0 0 0 79.969293 32.062136 84.000315 84.000315 0 0 0 66.201799-55.225013l84.496441-241.613311 241.551295-84.527449z m-51.876164-83.101087L688.374678 636.099015a83.411166 83.411166 0 0 0-51.597093 51.566086L557.521474 914.239595l-145.364887-191.039477a83.597213 83.597213 0 0 0-64.961485-33.054388L107.287225 684.781369l136.682684-197.272059a83.566205 83.566205 0 0 0 11.441903-72.031278L186.326281 185.647711l229.861329 69.054523c24.620248 7.348865 50.852904 3.224818 72.00027-11.410895l197.272059-136.682684 5.333353 239.783846a83.411166 83.411166 0 0 0 33.116404 65.116524l190.977461 145.333879z"/>',
      { ...options, viewBox: '0 0 1025 1024', filled: true }
    ),
  heart: (options) =>
    svg(
      '<path d="M12 20.3 4.9 13.4a4.6 4.6 0 0 1 0-6.6 4.8 4.8 0 0 1 6.7 0l.4.4.4-.4a4.8 4.8 0 0 1 6.7 0 4.6 4.6 0 0 1 0 6.6Z"/>',
      options
    ),
  heartFilled: (options) =>
    svg(
      '<path d="M12 20.3 4.9 13.4a4.6 4.6 0 0 1 0-6.6 4.8 4.8 0 0 1 6.7 0l.4.4.4-.4a4.8 4.8 0 0 1 6.7 0 4.6 4.6 0 0 1 0 6.6Z"/>',
      { ...options, filled: true }
    ),
  search: (options) => svg('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>', options),
  arrowRight: (options) => svg('<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>', options),
  arrowLeft: (options) => svg('<path d="M20 12H5"/><path d="m11 18-6-6 6-6"/>', options),
  arrowUp: (options) => svg('<path d="M12 20V5"/><path d="m6 11 6-6 6 6"/>', options),
  menu: (options) => svg('<path d="M4 7h16M4 12h16M4 17h16"/>', options),
  close: (options) => svg('<path d="m6 6 12 12M18 6 6 18"/>', options),
  star: (options) =>
    svg(
      '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z"/>',
      options
    ),
  book: (options) =>
    svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22Z"/>', options),
  sparkle: (options) =>
    svg('<path d="M12 3c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7Z"/><path d="M19 16c.3 1.7 1 2.4 2.7 2.7-1.7.3-2.4 1-2.7 2.7-.3-1.7-1-2.4-2.7-2.7 1.7-.3 2.4-1 2.7-2.7Z"/>', options),
  font: (options) =>
    svg('<path d="M4.5 18 9.5 5h2L16.5 18"/><path d="M6.8 13.2h7.4"/><path d="M2.8 18h3.2M15.8 18h3.2"/><path d="M19 3.5v5M16.5 6h5"/>', options),
  headphones: (options) =>
    svg('<path d="M4 13.5V12a8 8 0 0 1 16 0v1.5"/><rect x="2.8" y="13" width="4.4" height="6.5" rx="2.2"/><rect x="16.8" y="13" width="4.4" height="6.5" rx="2.2"/><path d="M19 19.5c0 1.4-1.2 2.3-2.8 2.3H15"/>', options),
  print: (options) =>
    svg('<path d="M7 8V3.5h10V8"/><path d="M7 17H5.5A2.5 2.5 0 0 1 3 14.5v-4A3.5 3.5 0 0 1 6.5 7h11A3.5 3.5 0 0 1 21 10.5v4a2.5 2.5 0 0 1-2.5 2.5H17"/><path d="M7 14h10v7H7z"/><path d="M17 11h.01"/>', options),
  clock: (options) => svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', options),
  check: (options) => svg('<path d="m5 12.5 4.2 4.2L19 7"/>', options),
  home: (options) => svg('<path d="m4 11 8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>', options),
  shuffle: (options) =>
    svg('<path d="M4 7h3c4 0 6 10 10 10h3"/><path d="m17 14 3 3-3 3"/><path d="M4 17h3c1.4 0 2.6-1.2 3.8-2.6"/><path d="M14 8.5c.9-.9 1.8-1.5 3-1.5h3"/><path d="m17 4 3 3-3 3"/>', options),
  chevronDown: (options) => svg('<path d="m6 9 6 6 6-6"/>', options),
  quote: (options) =>
    svg('<path d="M9 7H4.5A1.5 1.5 0 0 0 3 8.5V13h6V7Z"/><path d="M9 13c0 3-1.5 4.5-4 5"/><path d="M20 7h-4.5A1.5 1.5 0 0 0 14 8.5V13h6V7Z"/><path d="M20 13c0 3-1.5 4.5-4 5"/>', options),
  leaf: (options) => svg('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14Z"/><path d="M5 19c2-4 5-7 9-9"/>', options),
  sun: (options) =>
    svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>', options),
  play: (options) => svg('<path d="M8 5.5v13l10-6.5Z"/>', options),
  user: (options) => svg('<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.7-4 3.2-6 7.5-6s6.8 2 7.5 6"/>', options)
};

export const icon = (name, options) => (icons[name] ? icons[name](options) : '');
