import { Trans } from '@lingui/react/macro';
import { Badge } from '@minimalstuff/ui';

type EmailVerificationBadgeProps = {
	emailVerifiedAt: string | null;
};

/**
 * Whether anybody ever proved they read the mailbox this account is named
 * after. On an instance with outgoing mail it is also whether the account can
 * sign in at all.
 */
export const EmailVerificationBadge = ({
	emailVerifiedAt,
}: Readonly<EmailVerificationBadgeProps>) => (
	<Badge color={emailVerifiedAt ? 'success' : 'warning'} radius="full">
		<i
			className={
				emailVerifiedAt
					? 'i-mdi-check-circle w-3.5 h-3.5'
					: 'i-mdi-alert-circle w-3.5 h-3.5'
			}
		/>
		{emailVerifiedAt ? <Trans>Confirmed</Trans> : <Trans>Unconfirmed</Trans>}
	</Badge>
);
