export interface CatalogLink { label: string; path: string; }
export interface CatalogGroup { app: string | null; sections: Array<{ title: string; links: CatalogLink[] }>; }
export interface NavCatalog { groups: CatalogGroup[]; }
export interface SideSection { title: string; links: Array<{ label: string; path: string }>; }

export function sideSections(catalog: NavCatalog, self: string): SideSection[] {
  const group = catalog.groups.find((item) => item?.app === self);
  return (group?.sections ?? []).map((section) => ({
    title: section.title,
    links: (section.links ?? []).map((link) => ({ label: link.label, path: link.path ? `/${link.path}` : '/' })),
  }));
}

export function fallbackSide(_self: string): SideSection[] { return []; }

export function loadCatalog(signal: AbortSignal): Promise<NavCatalog | null> {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const url = local ? 'http://localhost:3002/api/apps/catalog' : '/api/apps/catalog';
  return fetch(url, { signal }).then(async (response) => {
    if (!response.ok) return null;
    const body = await response.json() as NavCatalog;
    return Array.isArray(body?.groups) ? body : null;
  }).catch(() => null);
}

