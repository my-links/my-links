import { t } from '@lingui/core/macro';
import { Button, Menu, MenuItem } from '@minimalstuff/ui';

import type { Layout } from '~/stores/layout_store';
import { useLayoutStore } from '~/stores/layout_store';

function getLayoutOptions(): Array<{
	value: Layout;
	icon: string;
	label: string;
}> {
	return [
		{
			value: 'list',
			icon: 'i-ant-design-unordered-list-outlined',
			label: t`List`,
		},
		{ value: 'grid', icon: 'i-ant-design-appstore-outlined', label: t`Grid` },
		{
			value: 'masonry',
			icon: 'i-ant-design-pic-center-outlined',
			label: t`Masonry`,
		},
		{
			value: 'compact',
			icon: 'i-ant-design-compress-outlined',
			label: t`Compact`,
		},
	];
}

type FilterListProps = {
	layoutStoreKey: string;
};

export function FilterList({ layoutStoreKey }: Readonly<FilterListProps>) {
	const { layout, setLayout } = useLayoutStore(layoutStoreKey);
	const options = getLayoutOptions();
	const current = options.find((option) => option.value === layout);

	const handleSelectLayout = (value: Layout) => () => setLayout(value);

	return (
		<div data-tour="link-layout">
			<Menu
				align="end"
				trigger={
					<Button
						variant="outline"
						color="neutral"
						startIcon={current?.icon}
						endIcon="i-mdi-chevron-down"
					>
						{current?.label}
					</Button>
				}
			>
				{options.map((option) => (
					<MenuItem
						key={option.value}
						icon={option.icon}
						selected={layout === option.value}
						onClick={handleSelectLayout(option.value)}
					>
						{option.label}
					</MenuItem>
				))}
			</Menu>
		</div>
	);
}
