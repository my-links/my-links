import { router } from '@inertiajs/react';
import { Trans } from '@lingui/react/macro';
import { Button, CopyButton } from '@minimalstuff/ui';

import { DashboardHeaderActions } from '~/components/dashboard/headers/dashboard_header_actions';
import { DashboardHeaderMeta } from '~/components/dashboard/headers/dashboard_header_meta';
import { DashboardHeaderTitle } from '~/components/dashboard/headers/dashboard_header_title';
import { MobileAppBar } from '~/components/dashboard/headers/mobile_app_bar';
import { useDashboardProps } from '~/hooks/use_dashboard_props';
import { useIsMobile } from '~/hooks/use_is_mobile';
import { cn } from '~/lib/cn';
import { buildCollectionShareUrl } from '~/lib/collection_share_url';
import { urlFor } from '~/lib/tuyau';

export type DashboardHeaderProps = {
	isFavorite: boolean;
	onToggleSidebar: () => void;
	onCreateCollection: () => void;
	onEditCollection: () => void;
	onDeleteCollection: () => void;
	onCreateLink: () => void;
	onOpenSearch: () => void;
};

export function DashboardHeader({
	isFavorite,
	onToggleSidebar,
	onCreateCollection,
	onEditCollection,
	onDeleteCollection,
	onCreateLink,
	onOpenSearch,
}: Readonly<DashboardHeaderProps>) {
	const { activeCollection } = useDashboardProps();
	const isMobile = useIsMobile();

	const collectionDescription = activeCollection?.description ?? undefined;

	const shareUrl = activeCollection?.id
		? buildCollectionShareUrl(activeCollection.id)
		: '';

	const handleUnfollow = () => {
		if (!activeCollection?.id) return;
		const unfollowUrl = urlFor('collection.unfollow', {
			id: activeCollection.id,
		});
		router.post(unfollowUrl);
	};

	return (
		<CopyButton value={shareUrl}>
			{({ copy }) => {
				const handleShareCollection = () => void copy();

				return (
					<>
						{isMobile && (
							<MobileAppBar
								isFavorite={isFavorite}
								onToggleSidebar={onToggleSidebar}
								onCreateCollection={onCreateCollection}
								onEditCollection={onEditCollection}
								onDeleteCollection={onDeleteCollection}
								onCreateLink={onCreateLink}
								onOpenSearch={onOpenSearch}
								onHandleShareCollection={handleShareCollection}
								onHandleUnfollow={handleUnfollow}
							/>
						)}
						<header
							className={cn(
								'md:border-b border-gray-200/50 dark:border-gray-700/50',
								isMobile ? 'px-4 py-3' : 'p-4 pb-4'
							)}
						>
							<div className="flex flex-col min-[1460px]:flex-row min-[1460px]:items-start justify-between gap-4">
								<div className="min-w-0">
									{!isMobile && (
										<DashboardHeaderTitle isFavorite={isFavorite} />
									)}

									{collectionDescription && (
										<p className="mt-1 text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line break-words">
											{collectionDescription}
										</p>
									)}

									<DashboardHeaderMeta isFavorite={isFavorite} />
								</div>

								{!isMobile && (
									<DashboardHeaderActions
										onCreateCollection={onCreateCollection}
										onCreateLink={onCreateLink}
										onShareCollection={handleShareCollection}
									/>
								)}
							</div>

							{!isMobile &&
								!isFavorite &&
								activeCollection?.isOwner === false && (
									<div className="mt-4 w-full flex items-center gap-2 flex-wrap">
										<Button color="danger" onClick={handleUnfollow}>
											<Trans>Unfollow</Trans>
										</Button>
									</div>
								)}
						</header>
					</>
				);
			}}
		</CopyButton>
	);
}
