import {
	DndContext,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors,
	type DragEndEvent,
	type DragStartEvent,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { CollectionsDragOverlay } from '@/components/collections/collections_drag_overlay';
import { useAddLinkToCollection } from '@/hooks/use_add_link_to_collection';
import { useCollections } from '@/hooks/use_collections';
import { useFollowedCollections } from '@/hooks/use_followed_collections';
import { useMoveLinkToCollection } from '@/hooks/use_move_link_to_collection';
import { useReorderCollections } from '@/hooks/use_reorder_collections';
import { useReorderFollowedCollections } from '@/hooks/use_reorder_followed_collections';
import { useReorderLinks } from '@/hooks/use_reorder_links';
import { useShiftModifier } from '@/hooks/use_shift_modifier';
import { sectionCollectionsForReorder } from '@/lib/collections_tree';
import { collectionsDndCollisionDetection } from '@/lib/dnd/collision_detection';
import { createCollectionsDndAnnouncements } from '@/lib/dnd/dnd_announcements';
import {
	COLLECTION_SECTION,
	visibilityForSection,
	type LinkDragData,
} from '@/lib/dnd/dnd_types';
import { armDragClickGuard } from '@/lib/dnd/drag_click_guard';
import {
	collectionIdForDropTarget,
	isCollectionDragData,
	isLinkDragData,
} from '@/lib/dnd/drag_data';

/**
 * Module-level, not inline literals: `useSensor` memoizes on `[sensor,
 * options]` by reference, and a new object reference handed to `<DndContext>`
 * mid-drag resets dnd-kit's internal sensor activation state, silently
 * dropping the gesture in progress (bit the webapp port during its own link
 * drag work: see plan phase 5b).
 */
const POINTER_SENSOR_OPTIONS = { activationConstraint: { distance: 8 } };
const KEYBOARD_SENSOR_OPTIONS = {
	coordinateGetter: sortableKeyboardCoordinates,
};
const ANNOUNCEMENTS = createCollectionsDndAnnouncements();

type CollectionsDndProviderProps = {
	children: ReactNode;
};

export function CollectionsDndProvider({
	children,
}: Readonly<CollectionsDndProviderProps>) {
	const { collections } = useCollections();
	const { followedCollections } = useFollowedCollections();
	const reorderCollections = useReorderCollections();
	const reorderFollowedCollections = useReorderFollowedCollections();
	const reorderLinks = useReorderLinks();
	const moveLinkToCollection = useMoveLinkToCollection();
	const addLinkToCollection = useAddLinkToCollection();
	const [activeDragKind, setActiveDragKind] = useState<
		'collection' | 'link' | null
	>(null);
	const { isShiftPressed, isShiftPressedRef } = useShiftModifier(
		activeDragKind === 'link'
	);
	const sensors = useSensors(
		useSensor(PointerSensor, POINTER_SENSOR_OPTIONS),
		useSensor(KeyboardSensor, KEYBOARD_SENSOR_OPTIONS)
	);

	const handleDragStart = (event: DragStartEvent) => {
		const data = event.active.data.current;
		if (isCollectionDragData(data)) {
			setActiveDragKind('collection');
		} else if (isLinkDragData(data)) {
			setActiveDragKind('link');
		}
	};

	const handleCollectionDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over) return;

		const activeData = active.data.current;
		const overData = over.data.current;
		if (!isCollectionDragData(activeData) || !isCollectionDragData(overData)) {
			return;
		}
		if (activeData.collectionId === overData.collectionId) return;

		if (activeData.section === COLLECTION_SECTION.FOLLOWED) {
			const activeIndex = followedCollections.findIndex(
				(collection) => collection.id === activeData.collectionId
			);
			const overIndex = followedCollections.findIndex(
				(collection) => collection.id === overData.collectionId
			);
			if (activeIndex === -1 || overIndex === -1) return;

			const reordered = arrayMove(followedCollections, activeIndex, overIndex);
			reorderFollowedCollections.mutate({
				collectionIds: reordered.map((collection) => collection.id),
			});
			return;
		}

		const visibility = visibilityForSection(activeData.section);
		const sectionCollections = sectionCollectionsForReorder(
			collections,
			visibility
		);

		const activeIndex = sectionCollections.findIndex(
			(collection) => collection.id === activeData.collectionId
		);
		const overIndex = sectionCollections.findIndex(
			(collection) => collection.id === overData.collectionId
		);
		if (activeIndex === -1 || overIndex === -1) return;

		const reordered = arrayMove(sectionCollections, activeIndex, overIndex);
		reorderCollections.mutate({
			visibility,
			collectionIds: reordered.map((collection) => collection.id),
		});
	};

	const fileLinkIntoCollection = (
		activeData: LinkDragData,
		toCollectionId: number
	) => {
		if (isShiftPressedRef.current) {
			addLinkToCollection.mutate({
				linkId: activeData.linkId,
				collectionId: toCollectionId,
			});
			return;
		}
		moveLinkToCollection.mutate({
			linkId: activeData.linkId,
			fromCollectionId: activeData.collectionId,
			toCollectionId,
		});
	};

	const reorderLinksWithinCollection = (
		activeData: LinkDragData,
		overLinkId: number
	) => {
		const collection = collections.find(
			(item) => item.id === activeData.collectionId
		);
		const links = collection?.links ?? [];
		const activeIndex = links.findIndex(
			(link) => link.id === activeData.linkId
		);
		const overIndex = links.findIndex((link) => link.id === overLinkId);
		if (activeIndex === -1 || overIndex === -1) return;

		const reordered = arrayMove(links, activeIndex, overIndex);
		reorderLinks.mutate({
			collectionId: activeData.collectionId,
			linkIds: reordered.map((link) => link.id),
		});
	};

	const handleLinkDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over) return;

		const activeData = active.data.current;
		if (!isLinkDragData(activeData)) return;

		const overData = over.data.current;
		const overCollectionId = collectionIdForDropTarget(overData);
		if (overCollectionId === undefined) return;

		if (overCollectionId !== activeData.collectionId) {
			fileLinkIntoCollection(activeData, overCollectionId);
			return;
		}

		if (isLinkDragData(overData) && overData.linkId !== activeData.linkId) {
			reorderLinksWithinCollection(activeData, overData.linkId);
		}
	};

	const handleDragEnd = (event: DragEndEvent) => {
		armDragClickGuard();
		setActiveDragKind(null);

		const activeData = event.active.data.current;
		if (isCollectionDragData(activeData)) {
			handleCollectionDragEnd(event);
		} else if (isLinkDragData(activeData)) {
			handleLinkDragEnd(event);
		}
	};

	const handleDragCancel = () => {
		armDragClickGuard();
		setActiveDragKind(null);
	};

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={collectionsDndCollisionDetection}
			accessibility={{ announcements: ANNOUNCEMENTS }}
			onDragStart={handleDragStart}
			onDragEnd={handleDragEnd}
			onDragCancel={handleDragCancel}
		>
			{children}
			<CollectionsDragOverlay isShiftPressed={isShiftPressed} />
		</DndContext>
	);
}
