import type { Data } from '@generated/data';

import type { Visibility } from '~/components/dashboard/forms/form_collection_content';
import { useOptimisticOrder } from '~/hooks/use_optimistic_order';
import { urlFor } from '~/lib/tuyau';

type CollectionWithLinks = Data.Collection.Variants['withLinks'];

export function useReorderCollections(
	visibility: Visibility,
	serverCollections: CollectionWithLinks[]
) {
	const { items, moveAndCommit, replaceItems } =
		useOptimisticOrder(serverCollections);

	const reorder = (activeId: number, overId: number) => {
		moveAndCommit(
			activeId,
			overId,
			urlFor('collection.reorder-owned'),
			(collectionIds) => ({ visibility, collectionIds })
		);
	};

	return { collections: items, reorder, replaceCollections: replaceItems };
}
