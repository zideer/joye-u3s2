const normalizePath = (path) => {
  if (!path) return '/';
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : withLeading;
};

export const parseHash = () => {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [rawPath, rawQuery = ''] = raw.split('?');
  const path = normalizePath(decodeURI(rawPath));
  const query = {};
  new URLSearchParams(rawQuery).forEach((value, key) => {
    query[key] = value;
  });
  return { path, query, raw };
};

export const navigate = (path, { replace = false } = {}) => {
  const target = `#${normalizePath(path)}`;
  if (replace) {
    window.history.replaceState(null, '', target);
  } else if (window.location.hash !== target) {
    window.location.hash = target;
  }
};

export const replaceQuery = (query) => {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined && value !== 'all') params.set(key, value);
  });
  const search = params.toString();
  const { path } = parseHash();
  const target = `#${path}${search ? `?${search}` : ''}`;
  window.history.replaceState(null, '', target);
};

export const initRouter = (onRoute) => {
  let currentPath = '';

  const handle = () => {
    const route = parseHash();
    const pathChanged = route.path !== currentPath;
    currentPath = route.path;
    onRoute(route, { scrollTop: pathChanged });
  };

  window.addEventListener('hashchange', handle);
  if (!window.location.hash) {
    window.history.replaceState(null, '', '#/');
  }
  handle();
};
