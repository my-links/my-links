import { Button } from '@minimalstuff/ui';
import { useState, type FormEvent } from 'react';

import {
	LinkFormFields,
	type LinkFormValues,
} from '@/components/links/link_form_fields';
import { useUpdateLink } from '@/hooks/use_update_link';
import type { CollectionWithLinks, LinkResource } from '@/lib/api/types';
import { trimToNullableText } from '@/lib/strings';

type EditLinkModalProps = {
	link: LinkResource;
	collections: CollectionWithLinks[];
	onClose: () => void;
};

export function EditLinkModal({
	link,
	collections,
	onClose,
}: Readonly<EditLinkModalProps>) {
	const updateLink = useUpdateLink();
	// Inbox membership is the "no collection" fallback, not an explicit choice;
	// strip it so an Inbox-only link opens with nothing checked, and clearing
	// every box lands it back there.
	const inboxCollectionId = collections.find(
		(collection) => collection.isDefault
	)?.id;
	const [values, setValues] = useState<LinkFormValues>({
		name: link.name,
		url: link.url,
		description: link.description,
		favorite: link.favorite,
		collectionIds: link.collectionIds.filter((id) => id !== inboxCollectionId),
	});

	const isFormValid = values.name.trim() !== '' && values.url.trim() !== '';

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		updateLink.mutate(
			{
				linkId: link.id,
				input: {
					name: values.name.trim(),
					url: values.url.trim(),
					description: trimToNullableText(values.description),
					favorite: values.favorite,
					collectionIds: values.collectionIds,
				},
			},
			{ onSuccess: onClose }
		);
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<LinkFormFields
				values={values}
				onChange={setValues}
				collections={collections}
				isDisabled={updateLink.isPending}
			/>
			{updateLink.isError && (
				<p className="text-sm text-red-600 dark:text-red-400">
					Couldn't update the link. Try again.
				</p>
			)}
			<div className="flex justify-end gap-2 border-t border-gray-200 pt-3 dark:border-gray-700">
				<Button
					variant="outline"
					color="neutral"
					type="button"
					onClick={onClose}
				>
					Cancel
				</Button>
				<Button
					type="submit"
					loading={updateLink.isPending}
					disabled={!isFormValid}
				>
					Save
				</Button>
			</div>
		</form>
	);
}
