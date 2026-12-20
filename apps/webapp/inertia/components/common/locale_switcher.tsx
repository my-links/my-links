import { t } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { SegmentedControl } from '@minimalstuff/ui';

import { SUPPORTED_LOCALES } from '~/consts/i18n';
import { dynamicActivate, persistLocale, type Locale } from '~/i18n/index';

const LOCALE_LABELS: Record<Locale, string> = {
	en: 'EN',
	fr: 'FR',
} as const;

const LOCALE_FLAG_CLASSES: Record<Locale, string> = {
	en: 'i-twemoji:flag-united-kingdom',
	fr: 'i-twemoji:flag-france',
} as const;

const LOCALE_OPTIONS = SUPPORTED_LOCALES.map((locale) => ({
	value: locale,
	label: LOCALE_LABELS[locale],
	icon: LOCALE_FLAG_CLASSES[locale],
}));

export function LocaleSwitcher() {
	const { i18n } = useLingui();

	const handleLocaleChange = async (locale: Locale) => {
		await dynamicActivate(locale);
		persistLocale(locale);
	};

	const handleChange = (locale: Locale) => void handleLocaleChange(locale);

	return (
		<SegmentedControl
			legend={t`Language`}
			hideLegend
			options={LOCALE_OPTIONS}
			value={i18n.locale as Locale}
			onChange={handleChange}
		/>
	);
}
