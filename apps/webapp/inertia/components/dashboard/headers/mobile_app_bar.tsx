import { Trans } from '@lingui/react/macro';
import { AppBar, IconButton } from '@minimalstuff/ui';

import { DashboardQuickAction } from '~/components/dashboard/headers/dashboard_quick_action';
import type { QuickActionsContentProps } from '~/components/dashboard/headers/quick_actions_content';
import { useDashboardProps } from '~/hooks/use_dashboard_props';

type MobileAppBarProps = Omit<QuickActionsContentProps, 'onClose'>;

export function MobileAppBar({
	onToggleSidebar,
	onOpenSearch,
	isFavorite,
	...quickActionProps
}: Readonly<MobileAppBarProps>) {
	const { activeCollection } = useDashboardProps();

	return (
		<AppBar
			className="min-h-12"
			start={
				<IconButton
					icon="i-ant-design-menu-outlined"
					onClick={onToggleSidebar}
					aria-label="Toggle sidebar"
					variant="ghost"
				/>
			}
			title={
				<span className="text-sm font-medium text-gray-900 dark:text-gray-100">
					{isFavorite ? <Trans>Favorites</Trans> : activeCollection?.name}
				</span>
			}
			end={
				<>
					<IconButton
						icon="i-ion-search"
						onClick={onOpenSearch}
						aria-label="Search"
						variant="ghost"
					/>
					<DashboardQuickAction
						{...quickActionProps}
						isFavorite={isFavorite}
						onToggleSidebar={onToggleSidebar}
						onOpenSearch={onOpenSearch}
					/>
				</>
			}
		/>
	);
}
