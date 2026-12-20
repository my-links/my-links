import { Link } from '@adonisjs/inertia/react';
import type { PageProps } from '@adonisjs/inertia/types';
import { useDroppable } from '@dnd-kit/core';
import type { Data } from '@generated/data';
import { usePage } from '@inertiajs/react';

import {
	EXPANDED_ITEM_CLASS,
	EXPANDED_LABEL_CLASS,
	RAIL_ITEM_CLASS,
	RAIL_LABEL_CLASS,
} from '~/consts/sidebar';
import { useIsMobile } from '~/hooks/use_is_mobile';
import { useSidebarMode } from '~/hooks/use_sidebar_mode';
import { cn } from '~/lib/cn';
import { useDashboardLayoutStore } from '~/stores/dashboard_layout_store';

type CollectionInboxItemProps = {
	collection: Data.Collection;
};

type PagePropsWithActiveCollection = PageProps & {
	activeCollection?: Data.Collection | null;
};

/**
 * The Inbox, pinned beside the favorites rather than listed among the
 * collections the user orders. It stays a drop target for a link (that is the
 * gesture for "file this nowhere in particular") but is never draggable
 * itself, so it takes a plain droppable instead of `useSortable`.
 */
export function CollectionInboxItem({
	collection,
}: Readonly<CollectionInboxItemProps>) {
	const { props } = usePage<PagePropsWithActiveCollection>();
	const isMobile = useIsMobile();
	const isActive = collection.id === props.activeCollection?.id;
	const isRail = useSidebarMode() === 'rail';
	const setSidebarOpen = useDashboardLayoutStore(
		(state) => state.setSidebarOpen
	);

	const { setNodeRef } = useDroppable({
		id: collection.id,
		disabled: isMobile,
		data: { kind: 'inbox', collectionId: collection.id },
	});

	const handleClick = () => {
		if (isMobile) {
			setSidebarOpen(false);
		}
	};

	const inboxLink = (
		<Link
			route="collection.inbox"
			preserveScroll
			data-tour="inbox"
			className={cn(
				'flex items-center rounded-md transition-colors',
				isRail ? RAIL_ITEM_CLASS : EXPANDED_ITEM_CLASS,
				'hover:bg-white/50 dark:hover:bg-gray-800/50',
				'text-gray-700 dark:text-gray-300',
				isActive &&
					'bg-blue-100/50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
			)}
			title={isRail ? undefined : collection.name}
			aria-label={isRail ? collection.name : undefined}
			onClick={handleClick}
		>
			<div className="w-5 h-5 flex-shrink-0 i-ant-design-inbox-outlined" />
			<span className={isRail ? RAIL_LABEL_CLASS : EXPANDED_LABEL_CLASS}>
				{collection.name}
			</span>
		</Link>
	);

	return <div ref={setNodeRef}>{inboxLink}</div>;
}
