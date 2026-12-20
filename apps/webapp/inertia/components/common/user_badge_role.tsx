import type { Data } from '@generated/data';
import { Trans } from '@lingui/react/macro';
import { Badge } from '@minimalstuff/ui';

type UserBadgeRoleProps = {
	user: Data.User.Variants['withCounters'];
};

export const UserBadgeRole = ({ user }: Readonly<UserBadgeRoleProps>) => (
	<Badge color={user.isAdmin ? 'danger' : 'success'} radius="full">
		{user.isAdmin ? <Trans>Admin</Trans> : <Trans>User</Trans>}
	</Badge>
);
