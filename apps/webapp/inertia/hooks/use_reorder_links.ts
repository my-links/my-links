import { useOptimisticOrder } from '~/hooks/use_optimistic_order';
import type { DisplayLink } from '~/lib/link';
import { urlFor } from '~/lib/tuyau';

export function useReorderLinks(
	collectionId: number,
	serverLinks: DisplayLink[]
) {
	const { items, moveAndCommit } = useOptimisticOrder(serverLinks);

	const reorder = (activeId: number, overId: number) => {
		moveAndCommit(
			activeId,
			overId,
			urlFor('collection.reorder-links', { id: collectionId }),
			(linkIds) => ({ linkIds })
		);
	};

	return { links: items, reorder };
}
