import { t } from '@lingui/core/macro';
import { SegmentedControl } from '@minimalstuff/ui';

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

	return (
		<SegmentedControl
			legend={t`Layout`}
			hideLegend
			options={getLayoutOptions()}
			value={layout}
			onChange={setLayout}
			labelVisibility="wide"
			data-tour="link-layout"
		/>
	);
}
