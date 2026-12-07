export const escalationDestinations = {
  us: { label: 'Open NCMEC provider reporting', href: 'https://report.cybertip.org/cybertip/' },
  other: { label: 'Find the appropriate national hotline', href: 'https://www.inhope.org/what-we-do/how-to-report' },
} as const;

export function confirmedDestination(selection: string, confirmed: boolean) {
  if (!confirmed) return null;
  if (selection === 'us') return escalationDestinations.us;
  if (selection === 'other') return escalationDestinations.other;
  return null;
}
