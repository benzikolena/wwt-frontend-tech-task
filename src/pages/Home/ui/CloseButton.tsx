import { ReactElement } from 'react'
import { useTranslation } from 'react-i18next'

interface CloseButtonProps {
	id: string
	onClose: () => void
}

export const CloseButton = ({
	id,
	onClose
}: CloseButtonProps): ReactElement => {
	const { t } = useTranslation('filter')

	return (
		<button
			type="button"
			id={id}
			className="absolute top-4 right-4 w-[40px] h-[40px] border-2 text-gray-500 border-gray-500 hover:text-orange-500 hover:border-orange-500 transition-colors rounded-full flex text-2xl leading-none items-center justify-center cursor-pointer"
			onClick={onClose}
			aria-label={t('close')}
		>
			<svg
				className="w-5 h-5"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<path d="M18 6L6 18M6 6l12 12" />
			</svg>
		</button>
	)
}
