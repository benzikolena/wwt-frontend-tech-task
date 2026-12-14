import { ReactElement } from 'react'
import { useTranslation } from 'react-i18next'

import { CloseButton } from './CloseButton'

interface DialogConfirmProps {
	isConfirmOpen: boolean
	onConfirm: () => void
	onCancel: () => void
}

export const ConfirmDialog = ({
	isConfirmOpen,
	onConfirm,
	onCancel
}: DialogConfirmProps): ReactElement | null => {
	const { t } = useTranslation('filter')

	if (!isConfirmOpen) {
		return null
	}

	return (
		<div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/30 px-4 pb-4 pt-12 backdrop-blur-sm lg:pt-[min(280px,35vh)]">
			<div className="relative flex w-full max-w-[1280px] flex-col gap-8 rounded-[16px] bg-white p-6 text-center sm:p-8 lg:gap-[120px]">
				<CloseButton
					id="closeConfirmDialog"
					onClose={onCancel}
				></CloseButton>
				<h4 className="px-8 text-2xl font-medium lg:text-[40px] lg:leading-[48px]">
					{t('confirmTitle')}
				</h4>
				<div className="flex flex-col justify-center gap-4 sm:flex-row sm:gap-8">
					<button
						type="button"
						onClick={onCancel}
						className="h-[64px] w-full cursor-pointer rounded-[16px] border border-gray-400 bg-white px-4 text-sm font-semibold text-gray-700 hover:border-gray-600 sm:w-[280px]"
					>
						{t('useOldFilter')}
					</button>
					<button
						type="button"
						onClick={onConfirm}
						className="h-[64px] w-full cursor-pointer rounded-[16px] bg-[#FF5F00] px-4 text-sm font-semibold text-white hover:brightness-95 sm:w-[280px]"
					>
						{t('applyNewFilter')}
					</button>
				</div>
			</div>
		</div>
	)
}
