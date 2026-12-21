import type { Data } from '@generated/data';
import { Head } from '@inertiajs/react';
import { t } from '@lingui/core/macro';
import { Sidebar, SidebarProvider, useSidebar } from '@minimalstuff/ui';

import { SidebarAccountMenu } from '~/components/common/navigation/account_menu';
import { CollectionList } from '~/components/dashboard/collections/collection_list';
import { DashboardDndProvider } from '~/components/dashboard/dnd/dashboard_dnd_provider';
import { DashboardHeader } from '~/components/dashboard/headers/dashboard_header';
import { SidebarHeader } from '~/components/dashboard/sidebar/sidebar_header';
import { DashboardContent } from '~/components/dashboard/views/dashboard_content';
import { DashboardTour } from '~/components/tour/dashboard_tour';
import { useDashboardModals } from '~/hooks/use_dashboard_modals';
import { useDashboardPageTitle } from '~/hooks/use_dashboard_page_title';
import { useDashboardProps } from '~/hooks/use_dashboard_props';
import { useRefetchOnTabRefocus } from '~/hooks/use_refetch_on_tab_refocus';
import { AppLayout } from '~/layouts/app_layout';
import {
	SIDEBAR_MAX_WIDTH,
	SIDEBAR_MIN_WIDTH,
	useDashboardLayoutStore,
} from '~/stores/dashboard_layout_store';

export type DashboardProps = {
	followedCollections?: Data.Collection[];
	myPublicCollections?: Data.Collection[];
	myPrivateCollections?: Data.Collection[];
	// Not optional: every account has an Inbox, and both controllers that render
	// this page open one on read for the accounts that somehow don't.
	inboxCollection: Data.Collection;
	activeCollection?: Data.Collection.Variants['withLinks'] | null;
	favoriteLinks?: Data.Link[];
};

function DashboardBody() {
	const { activeCollection } = useDashboardProps();

	useRefetchOnTabRefocus();

	const { toggle: toggleSidebar } = useSidebar();
	const { sidebarWidth, setSidebarWidth } = useDashboardLayoutStore();

	const isFavorite = !activeCollection?.id;

	const pageTitle = useDashboardPageTitle();
	const {
		handleCreateCollection,
		handleEditCollection,
		handleDeleteCollection,
		handleCreateLink,
		handleOpenSearch,
	} = useDashboardModals();

	return (
		<>
			{pageTitle && <Head title={pageTitle} />}
			<DashboardTour />
			<DashboardDndProvider>
				<div className="flex h-full w-full">
					<Sidebar
						label={t`Collections`}
						className="!bg-transparent"
						overlayClassName="[&_[data-ms-slot=sidebar-overlay-header]]:hidden"
						headerClassName="!px-2 pt-4 pb-0"
						contentClassName="!px-2"
						footerClassName="!mx-2"
						as="aside"
						collapsed="rail"
						width={sidebarWidth}
						onWidthChange={setSidebarWidth}
						minWidth={SIDEBAR_MIN_WIDTH}
						maxWidth={SIDEBAR_MAX_WIDTH}
						header={<SidebarHeader onOpenSearch={handleOpenSearch} />}
						footer={<SidebarAccountMenu />}
					>
						<CollectionList />
					</Sidebar>

					<div className="flex-1 flex flex-col min-w-0">
						<DashboardHeader
							isFavorite={isFavorite}
							onToggleSidebar={toggleSidebar}
							onCreateCollection={handleCreateCollection}
							onEditCollection={handleEditCollection}
							onDeleteCollection={handleDeleteCollection}
							onCreateLink={handleCreateLink}
							onOpenSearch={handleOpenSearch}
						/>

						<div
							className="flex-1 overflow-y-auto p-2 md:pr-1 scrollbar-gutter-stable"
							scroll-region=""
						>
							<DashboardContent />
						</div>
					</div>
				</div>
			</DashboardDndProvider>
		</>
	);
}

export default function Dashboard() {
	const sidebarOpen = useDashboardLayoutStore((state) => state.sidebarOpen);
	const setSidebarOpen = useDashboardLayoutStore(
		(state) => state.setSidebarOpen
	);

	return (
		<SidebarProvider isOpen={sidebarOpen} onOpenChange={setSidebarOpen}>
			<DashboardBody />
		</SidebarProvider>
	);
}

Dashboard.layout = (page: React.ReactNode) => (
	<AppLayout isFlush>{page}</AppLayout>
);
