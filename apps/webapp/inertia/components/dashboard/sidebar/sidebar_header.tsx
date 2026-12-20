import { Link } from '@adonisjs/inertia/react';
import { t } from '@lingui/core/macro';
import { Kbd, SidebarButton, SidebarToggle } from '@minimalstuff/ui';

import { useSidebarMode } from '~/hooks/use_sidebar_mode';

type SidebarHeaderProps = {
	onOpenSearch: () => void;
};

/**
 * The rail has room for one thing on its top row, and it has to be the toggle
 * that gets the sidebar back: the logo steps aside for it rather than sharing.
 */
export function SidebarHeader({ onOpenSearch }: Readonly<SidebarHeaderProps>) {
	const isRail = useSidebarMode() === 'rail';

	return (
		<div className="space-y-3">
			<div className="flex items-center justify-between gap-2">
				{!isRail && (
					<Link
						route="home"
						className="block hover:opacity-80 transition-opacity"
						aria-label="MyLinks"
					>
						<img
							src="/logo.png"
							alt="MyLinks's logo"
							referrerPolicy="no-referrer"
							className="h-8"
						/>
					</Link>
				)}
				<SidebarToggle className={isRail ? 'mx-auto' : undefined} />
			</div>

			<SidebarButton
				icon="i-ion-search"
				onClick={onOpenSearch}
				data-tour="header-search"
				end={isRail ? undefined : <Kbd>Ctrl+K</Kbd>}
			>
				{t`Search`}
			</SidebarButton>
		</div>
	);
}
