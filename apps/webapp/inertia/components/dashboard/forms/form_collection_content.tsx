import type { Data } from '@generated/data';
import { t } from '@lingui/core/macro';
import { Trans } from '@lingui/react/macro';
import { IconButton, Input, RadioOptions, Textarea } from '@minimalstuff/ui';
import type { ChangeEvent } from 'react';

import { EmojiPicker } from '~/components/common/emoji_picker';
import { useIsMobile } from '~/hooks/use_is_mobile';

export type Visibility = Data.Collection['visibility'];

export type FormCollectionData = {
	name: string;
	description: string | null;
	visibility: Visibility;
	icon: string | null;
};

type FormCollectionContentProps = {
	data: FormCollectionData;
	setData: <TKey extends keyof FormCollectionData>(
		name: TKey,
		value: FormCollectionData[TKey]
	) => void;
	errors?: Record<string, string | string[]>;
	disableInputs?: boolean;
};

export function FormCollectionContent({
	data,
	setData,
	errors,
	disableInputs = false,
}: Readonly<FormCollectionContentProps>) {
	const isMobile = useIsMobile();
	const handleEmojiClick = (emoji: string | null) => setData('icon', emoji);
	const handleRemoveIcon = () => setData('icon', null);

	const handleNameChange = (event: ChangeEvent<HTMLInputElement>) =>
		setData('name', event.target.value);

	const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) =>
		setData('description', event.target.value);

	const handleVisibilityChange = (value: string) =>
		setData('visibility', value as Visibility);

	const visibilityOptions = [
		{
			value: 'PRIVATE',
			label: t`Private`,
			description: t`Only you can see this collection`,
		},
		{
			value: 'PUBLIC',
			label: t`Public`,
			description: t`The content will be visible to everyone`,
		},
	];

	return (
		<div className="space-y-4">
			<div className="flex items-start gap-2">
				<Input
					wrapperClassName="min-w-0 flex-1"
					label={t`Name`}
					type="text"
					id="name"
					value={data.name}
					onChange={handleNameChange}
					placeholder={t`Name`}
					error={Array.isArray(errors?.name) ? errors.name[0] : errors?.name}
					disabled={disableInputs}
					readOnly={disableInputs}
					autoFocus
					required
				/>
				<div className="mt-6 flex shrink-0 items-center gap-1">
					<EmojiPicker
						selectedEmoji={data.icon}
						setSelectedEmoji={handleEmojiClick}
						disabled={disableInputs}
					/>
					{data.icon && !disableInputs && (
						<IconButton
							icon="i-mdi-close"
							variant="ghost"
							color="neutral"
							size="sm"
							onClick={handleRemoveIcon}
							aria-label={t`Remove icon`}
						/>
					)}
				</div>
			</div>

			<Textarea
				label={t`Description`}
				id="description"
				value={data.description ?? ''}
				onChange={handleDescriptionChange}
				placeholder={t`Description`}
				rows={3}
				error={
					Array.isArray(errors?.description)
						? errors.description[0]
						: errors?.description
				}
				disabled={disableInputs}
				readOnly={disableInputs}
			/>

			<RadioOptions
				label={<Trans>Visibility</Trans>}
				options={visibilityOptions}
				value={data.visibility}
				onChange={handleVisibilityChange}
				orientation={isMobile ? 'vertical' : 'horizontal'}
				disabled={disableInputs}
				required
			/>
		</div>
	);
}
