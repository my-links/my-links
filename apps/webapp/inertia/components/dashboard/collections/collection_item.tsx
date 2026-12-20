import { Link } from '@adonisjs/inertia/react';
import type { PageProps } from '@adonisjs/inertia/types';
import type {
	DraggableAttributes,
	DraggableSyntheticListeners,
} from '@dnd-kit/core';
import type { Data } from '@generated/data';
import { usePage } from '@inertiajs/react';
import { Tooltip } from '@minimalstuff/ui';
import { useRef, type MouseEvent } from 'react';

import type { CollectionControlsRef } from '~/components/dashboard/collections/collection_controls';
import { CollectionControls } from '~/components/dashboard/collections/collection_controls';
import { RAIL_ITEM_CLASS } from '~/consts/sidebar';
import { useIsMobile } from '~/hooks/use_is_mobile';
import { useSidebarMode } from '~/hooks/use_sidebar_mode';
import { cn } from '~/lib/cn';
import { shouldSuppressClick } from '~/lib/dnd/drag_click_guard';
import { useDashboardLayoutStore } from '~/stores/dashboard_layout_store';

type CollectionItemProps = {
	collection: Data.Collection;
	dragAttributes?: DraggableAttributes;
	dragListeners?: DraggableSyntheticListeners;
	setActivatorNodeRef?: (element: HTMLElement | null) => void;
};

type PagePropsWithActiveCollection = PageProps & {
	activeCollection?: Data.Collection | null;
};

export function CollectionItem({
	collection,
	dragAttributes,
	dragListeners,
	setActivatorNodeRef,
}: Readonly<CollectionItemProps>) {
	const { props } = usePage<PagePropsWithActiveCollection>();
	const activeCollection = props.activeCollection;
	const isActive = collection.id === activeCollection?.id;
	const collectionControlsRef = useRef<CollectionControlsRef>(null);
	const isMobile = useIsMobile();
	const isRail = useSidebarMode() === 'rail';
	const setSidebarOpen = useDashboardLayoutStore(
		(state) => state.setSidebarOpen
	);

	const handleContextMenu = (e: MouseEvent) => {
		// openContextMenu redispatches a synthetic contextmenu event on a node
		// inside this same link, which bubbles back here; ignoring untrusted
		// events breaks that infinite loop instead of recursing forever.
		if (!e.nativeEvent.isTrusted) {
			return;
		}
		e.preventDefault();
		collectionControlsRef.current?.openContextMenu(e.clientX, e.clientY);
	};

	const handleClick = (e: MouseEvent) => {
		// The context menu's backdrop and items render through a portal, so
		// React bubbles their clicks here even though they sit outside this
		// anchor in the real DOM; treat those as not a click on the link.
		if (e.target instanceof Node && !e.currentTarget.contains(e.target)) {
			e.preventDefault();
			return;
		}
		if (shouldSuppressClick()) {
			e.preventDefault();
			return;
		}
		if (isMobile) {
			setSidebarOpen(false);
		}
	};

	const collectionLink = (
		<Link
			ref={setActivatorNodeRef}
			route="collection.show"
			routeParams={{ id: collection.id }}
			preserveScroll
			className={cn(
				'relative flex items-center gap-3 py-2 rounded-md transition-colors group',
				isRail ? RAIL_ITEM_CLASS : 'px-4',
				'hover:bg-white/50 dark:hover:bg-gray-800/50',
				'text-gray-700 dark:text-gray-300',
				isActive &&
					'bg-blue-100/50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
			)}
			onContextMenu={handleContextMenu}
			onClick={handleClick}
			title={isRail ? undefined : collection.name}
			aria-label={isRail ? collection.name : undefined}
			{...dragAttributes}
			{...dragListeners}
		>
			{collection.icon ? (
				<span className="text-lg flex-shrink-0 w-5 h-5 flex items-center justify-center">
					{collection.icon}
				</span>
			) : collection.isDefault ? (
				<div className="w-5 h-5 flex-shrink-0 i-ant-design-inbox-outlined" />
			) : (
				<div
					className={cn(
						'w-5 h-5 flex-shrink-0',
						isActive
							? 'i-ant-design-folder-open-filled'
							: 'i-ant-design-folder-outlined'
					)}
				/>
			)}
			{!isRail && <span className="truncate flex-1">{collection.name}</span>}
			<CollectionControls
				ref={collectionControlsRef}
				collection={collection}
				showQuickActions={!isRail}
			/>
		</Link>
	);

	return isRail ? (
		<Tooltip
			content={collection.name}
			position="right"
			className="!flex !justify-center"
		>
			{collectionLink}
		</Tooltip>
	) : (
		collectionLink
	);
}
