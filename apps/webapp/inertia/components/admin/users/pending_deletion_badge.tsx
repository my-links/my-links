import { t } from '@lingui/core/macro';
import { Trans } from '@lingui/react/macro';
import { Badge } from '@minimalstuff/ui';

import { formatDate } from '~/lib/format';

type PendingDeletionBadgeProps = {
	pendingDeletionAt: string | null;
	requestedByAdmin: boolean;
};

/**
 * Most accounts never have this set, so unlike `EmailVerificationBadge` (an
 * always-visible two-state flag) this one renders nothing at all until a
 * deletion request is actually pending.
 */
export const PendingDeletionBadge = ({
	pendingDeletionAt,
	requestedByAdmin,
}: Readonly<PendingDeletionBadgeProps>) => {
	if (!pendingDeletionAt) return null;

	const tooltip = requestedByAdmin
		? t`Deletion requested by an administrator on ${formatDate(pendingDeletionAt)}`
		: t`Deletion requested on ${formatDate(pendingDeletionAt)}`;

	return (
		<Badge color="danger" radius="full" title={tooltip}>
			<i className="i-mdi-clock-alert w-3.5 h-3.5" />
			<Trans>Pending deletion</Trans>
		</Badge>
	);
};
