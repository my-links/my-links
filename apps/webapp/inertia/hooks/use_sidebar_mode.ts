import { useSidebar } from '@minimalstuff/ui';

export type SidebarMode = 'rail' | 'expanded';

/**
 * Whether the dashboard sidebar column is collapsed to its rail. Over the page
 * (small screens) the library shows the sidebar expanded, so this reads
 * `expanded` there. Must be called under the dashboard `SidebarProvider`.
 */
export function useSidebarMode(): SidebarMode {
	const { isCollapsed } = useSidebar();

	return isCollapsed ? 'rail' : 'expanded';
}
