import { Badge } from '@minimalstuff/ui';

type AuthEventTypeBadgeProps = {
	type: string;
};

const REFUSAL_MARKERS = ['failed', 'blocked', 'revoked', 'cancelled'];

/**
 * The event, spelled the way the database stores it.
 *
 * Deliberately untranslated and unmapped: the value is what a `grep` over the
 * table or a support conversation will name, and a friendly label per event
 * would be a second vocabulary to keep in step with `AUTH_EVENT_TYPE`. Only
 * the colour is interpreted, what went wrong is what an administrator scans
 * for.
 */
export const AuthEventTypeBadge = ({
	type,
}: Readonly<AuthEventTypeBadgeProps>) => (
	<Badge
		color={
			REFUSAL_MARKERS.some((marker) => type.includes(marker))
				? 'danger'
				: 'neutral'
		}
		className="font-mono"
	>
		{type}
	</Badge>
);
