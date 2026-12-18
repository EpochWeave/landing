import type { NavItem } from '../../types/navigation'

// Section anchors live on the homepage; links resolve to `/#anchor` so they
// work from every route.
export const mainNavItems: NavItem[] = [
  { label: 'Industries', anchor: 'industries' },
  { label: 'Savings', anchor: 'savings' },
  { label: 'Pricing', anchor: 'pricing' },
  { label: 'Blog', path: '/blog' }
]

export function navItemTo(item: NavItem, onHome = false): string {
  return item.path ?? `${onHome ? '' : '/'}#${item.anchor}`
}
