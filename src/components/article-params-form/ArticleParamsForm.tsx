import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import {
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
} from 'src/constants/articleProps';
import { useCloseOnOutsideClickOrEsc } from './hooks/useCloseOnOutsideClickOrEsc';

import { useState, useRef } from 'react';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';

type ArticleParamsFormProps = {
	onApply: (settings: typeof defaultArticleState) => void;
};

export const ArticleParamsForm = ({ onApply }: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const asideRef = useRef<HTMLDivElement>(null);

	useCloseOnOutsideClickOrEsc({
		isOpenElement: isOpen,
		elementRef: asideRef,
		onClose: () => setIsOpen(false),
	});

	const [settings, setSettings] = useState({
		...defaultArticleState,
	});

	const handleSettingChange = <K extends keyof typeof settings>(
		key: K,
		value: (typeof settings)[K]
	) => {
		setSettings((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const handleResetBtn = () => {
		const resetSettings = { ...defaultArticleState };

		setSettings(resetSettings);
		onApply(resetSettings);
		setIsOpen(false);
	};

	const handleApplyBtn = (evt: React.FormEvent<HTMLFormElement>) => {
		evt.preventDefault();
		onApply(settings);
		setIsOpen(false);
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={() => setIsOpen((prev) => !prev)} />
			<aside
				ref={asideRef}
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form className={styles.form} onSubmit={handleApplyBtn}>
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={settings.fontFamilyOption}
						onChange={(value) => handleSettingChange('fontFamilyOption', value)}
					/>
					<RadioGroup
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={settings.fontSizeOption}
						onChange={(value) => handleSettingChange('fontSizeOption', value)}
						name='fontSize'
					/>
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={settings.fontColor}
						onChange={(value) => handleSettingChange('fontColor', value)}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={settings.backgroundColor}
						onChange={(value) => handleSettingChange('backgroundColor', value)}
					/>
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={settings.contentWidth}
						onChange={(value) => handleSettingChange('contentWidth', value)}
					/>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleResetBtn}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
