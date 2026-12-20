import { Trans } from '@lingui/react/macro';
import { BottomSheet, IconButton } from '@minimalstuff/ui';
import { useState } from 'react';

import {
	QuickActionsContent,
	type QuickActionsContentProps,
} from '~/components/dashboard/headers/quick_actions_content';

type DashboardQuickActionProps = Omit<QuickActionsContentProps, 'onClose'>;

export function DashboardQuickAction(
	props: Readonly<DashboardQuickActionProps>
) {
	const [isOpen, setIsOpen] = useState(false);

	const handleOpen = () => setIsOpen(true);
	const handleClose = () => setIsOpen(false);

	return (
		<>
			<IconButton
				icon="i-ant-design-thunderbolt-outlined"
				onClick={handleOpen}
				aria-label="Quick actions"
				variant="ghost"
			/>
			<BottomSheet
				isOpen={isOpen}
				onClose={handleClose}
				title={<Trans>Quick Actions</Trans>}
			>
				<div className="flex flex-col gap-4">
					<QuickActionsContent {...props} onClose={handleClose} />
				</div>
			</BottomSheet>
		</>
	);
}
