import { Trans } from '@lingui/react/macro';
import { Button, IconButton, Kbd, Tooltip } from '@minimalstuff/ui';

import { FilterList } from '~/components/common/filter_list';
import type { DashboardHeaderProps } from '~/components/dashboard/headers/dashboard_header';
import { KEYS } from '~/consts/keys';
import { useDashboardProps } from '~/hooks/use_dashboard_props';

type DashboardHeaderActionsProps = Pick<
	DashboardHeaderProps,
	'onCreateCollection' | 'onCreateLink'
> & {
	onShareCollection: () => void;
};

export function DashboardHeaderActions({
	onCreateCollection,
	onCreateLink,
	onShareCollection,
}: Readonly<DashboardHeaderActionsProps>) {
	const { activeCollection } = useDashboardProps();

	return (
		<div className="flex items-center gap-2 flex-wrap flex-shrink-0">
			{activeCollection?.visibility === 'PUBLIC' && (
				<Tooltip
					content={<Trans>Click to copy link</Trans>}
					temporaryContent={<Trans>Copied!</Trans>}
					showOnClick
					position="bottom"
				>
					<IconButton
						icon="i-ant-design-share-alt-outlined"
						onClick={onShareCollection}
						aria-label="Share collection"
						variant="outline"
						size="md"
					/>
				</Tooltip>
			)}

			{activeCollection?.isOwner !== false && (
				<Button color="primary" onClick={onCreateLink} variant="subtle">
					<Trans>
						Create link <Kbd>{KEYS.OPEN_CREATE_LINK_KEY}</Kbd>
					</Trans>
				</Button>
			)}

			{
				<Button
					variant="subtle"
					onClick={onCreateCollection}
					data-tour="create-collection"
				>
					<Trans>
						Create collection <Kbd>{KEYS.OPEN_CREATE_COLLECTION_KEY}</Kbd>
					</Trans>
				</Button>
			}

			{<FilterList layoutStoreKey="dashboard" />}
		</div>
	);
}
