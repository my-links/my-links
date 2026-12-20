import type { Data } from '@generated/data';
import { t } from '@lingui/core/macro';
import { Trans } from '@lingui/react/macro';
import { MultiCombobox } from '@minimalstuff/ui';
import { useMemo } from 'react';

type FormLinkCollectionsFieldProps = {
	collections: Data.Collection[];
	selectedIds: Data.Collection['id'][];
	onChange: (collectionIds: Data.Collection['id'][]) => void;
	error?: string;
	disabled: boolean;
};

export function FormLinkCollectionsField({
	collections,
	selectedIds,
	onChange,
	error,
	disabled,
}: Readonly<FormLinkCollectionsFieldProps>) {
	// The default (Inbox) collection is the implicit home for links with no
	// collection selected, so it's never offered as an explicit choice here.
	const options = useMemo(
		() =>
			collections
				.filter((collection) => !collection.isDefault)
				.map((collection) => ({
					value: String(collection.id),
					label: collection.name,
				})),
		[collections]
	);

	const values = useMemo(() => selectedIds.map(String), [selectedIds]);

	const handleChange = (nextValues: readonly string[]) =>
		onChange(nextValues.map(Number));

	return (
		<MultiCombobox
			label={<Trans>Collections ({options.length})</Trans>}
			description={
				selectedIds.length === 0 ? (
					<Trans>No collection selected. This link goes to your Inbox.</Trans>
				) : undefined
			}
			options={options}
			values={values}
			onChange={handleChange}
			placeholder={t`Select collections`}
			searchPlaceholder={t`Search collections`}
			noResultsText={t`No collections match your search.`}
			error={error}
			disabled={disabled}
			optionLabelOverflow="wrap-active"
		/>
	);
}
