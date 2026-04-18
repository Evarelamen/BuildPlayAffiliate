export interface NavItem {
  to: string;
  label: string;
  description: string;
}

/**
 * Primary sidebar navigation items. Keep in sync with route definitions
 * in `AppRoutes.tsx`.
 */
export const navigationItems: NavItem[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    description: 'Workflow overview and key metrics',
  },
  {
    to: '/agents',
    label: 'Agents',
    description: 'Status of the 9 workflow agents',
  },
  {
    to: '/builds',
    label: 'Builds',
    description: '$600 and $800 PC build specs',
  },
  {
    to: '/content',
    label: 'Content',
    description: 'TikTok scripts, landing pages, emails',
  },
  {
    to: '/compliance',
    label: 'Compliance',
    description: 'FTC disclosures and policy checks',
  },
  {
    to: '/approvals',
    label: 'Approvals',
    description: 'Human-in-the-loop approval queue',
  },
  {
    to: '/analytics',
    label: 'Analytics',
    description: 'Watch time, CTR, conversions, revenue',
  },
  {
    to: '/settings',
    label: 'Settings',
    description: 'Integrations and workflow configuration',
  },
];
