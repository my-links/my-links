import type {
	DraggableAttributes,
	DraggableSyntheticListeners,
} from '@dnd-kit/core';
import { useRef, useState } from 'react';

import type { LinkControlsRef } from '~/components/dashboard/links/link_controls';
import { LinkControls } from '~/components/dashboard/links/link_controls';
import { LinkItemSummary } from '~/components/dashboard/links/link_item_summary';
import { cn } from '~/lib/cn';
import { shouldSuppressClick } from '~/lib/dnd/drag_click_guard';
import type { DisplayLink } from '~/lib/link';
import { recordLinkVisit } from '~/lib/links/record_link_visit';

const MIDDLE_MOUSE_BUTTON = 1;

type LinkItemProps = {
	link: DisplayLink;
	hideMenu?: boolean;
	layout?: 'grid' | 'list' | 'compact' | 'masonry';
	dragAttributes?: DraggableAttributes;
	dragListeners?: DraggableSyntheticListeners;
	setActivatorNodeRef?: (element: HTMLElement | null) => void;
};

export function LinkItem({
	link,
	hideMenu = false,
	layout = 'grid',
	dragAttributes,
	dragListeners,
	setActivatorNodeRef,
}: Readonly<LinkItemProps>) {
	const { url, description } = link;
	const showFavoriteIcon = !hideMenu && 'favorite' in link && link.favorite;
	const linkControlsRef = useRef<LinkControlsRef>(null);
	const [faviconCacheBust, setFaviconCacheBust] = useState(0);

	const handleFaviconRefreshed = () => {
		setFaviconCacheBust((version) => version + 1);
	};

	const isInsideControls = (e: React.MouseEvent) =>
		!hideMenu && (e.target as HTMLElement).closest('[data-link-controls]');

	const handleClick = (e: React.MouseEvent) => {
		if (shouldSuppressClick()) {
			e.preventDefault();
			return;
		}
		if (isInsideControls(e)) {
			e.preventDefault();
			e.stopPropagation();
			return;
		}
		recordLinkVisit(link.id);
	};

	const handleAuxClick = (e: React.MouseEvent) => {
		if (e.button !== MIDDLE_MOUSE_BUTTON || isInsideControls(e)) return;
		recordLinkVisit(link.id);
	};

	const handleContextMenu = (e: React.MouseEvent) => {
		// openContextMenu redispatches a synthetic contextmenu event on a node
		// inside this same link, which bubbles back here; ignoring untrusted
		// events breaks that infinite loop instead of recursing forever.
		if (!hideMenu && e.nativeEvent.isTrusted) {
			e.preventDefault();
			linkControlsRef.current?.openContextMenu(e.clientX, e.clientY);
		}
	};

	const isCompact = layout === 'compact';
	const isList = layout === 'list';

	// Navigates straight to `url` (no redirect hop); the click is recorded on the side.
	return (
		<a
			ref={setActivatorNodeRef}
			href={url}
			target="_blank"
			rel="noreferrer"
			onClick={handleClick}
			onAuxClick={handleAuxClick}
			onContextMenu={handleContextMenu}
			className={cn(
				'block rounded-lg border',
				'bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm',
				'border-gray-200/50 dark:border-gray-700/50',
				'hover:border-blue-300 dark:hover:border-blue-500',
				'hover:shadow-md',
				isList ? 'p-4' : 'p-4',
				isCompact && 'p-3'
			)}
			title={url}
			{...dragAttributes}
			{...dragListeners}
		>
			<div className="flex items-start gap-3 flex-row">
				<LinkItemSummary
					link={link}
					isCompact={isCompact}
					showFavoriteIcon={showFavoriteIcon}
					faviconCacheBust={faviconCacheBust}
				/>
				{!hideMenu && (
					<div data-link-controls className="self-start">
						<LinkControls
							ref={linkControlsRef}
							link={link}
							onFaviconRefreshed={handleFaviconRefreshed}
						/>
					</div>
				)}
			</div>
			{description && !isCompact && (
				<p
					className={cn(
						'mt-3 text-sm text-gray-600 dark:text-gray-400',
						'line-clamp-3 break-words whitespace-pre-line'
					)}
				>
					{description}
				</p>
			)}
		</a>
	);
}
