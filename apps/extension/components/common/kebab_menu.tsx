import { IconButton, Menu } from '@minimalstuff/ui';
import type { ReactNode } from 'react';

type KebabMenuProps = {
	label: string;
	children: ReactNode;
};

/** Row-level actions (edit, delete) behind a kebab button, on the library `Menu`. */
export function KebabMenu({ label, children }: Readonly<KebabMenuProps>) {
	return (
		<Menu
			align="end"
			trigger={
				<IconButton
					icon="i-mdi-dots-vertical"
					aria-label={label}
					size="sm"
					variant="ghost"
				/>
			}
		>
			{children}
		</Menu>
	);
}
