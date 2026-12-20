import { Badge } from '@minimalstuff/ui';

import { cn } from '~/lib/cn';

type UserCountBadgeProps = {
	icon: string;
	count: number;
};

export const UserCountBadge = ({
	icon,
	count,
}: Readonly<UserCountBadgeProps>) => (
	<Badge color="neutral" size="md">
		<i className={cn(icon, 'w-4 h-4')} />
		{count}
	</Badge>
);
