import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFilterCache } from '../../../store/useFilterCache'
import { Modal } from './Modal'

export const App = () => {
	const [isModalOpen, setIsModalOpen] = useState(false)
	const savedFilters = useFilterCache(state => state.savedFilters)
	const openModal = () => {
		setIsModalOpen(true)
	}
	const closeModal = () => {
		setIsModalOpen(false)
	}
	const { t } = useTranslation('filter')

	return (
		<main className="w-full min-h-dvh flex flex-col items-center pt-24 pb-10 px-6">
			<h1 className="text-6xl text-gray-600 mb-12 text-center">
				{t('pageTitle')}
			</h1>

			<button
				type="button"
				id="openModal"
				className="m-5 px-10 py-5 bg-orange-600 hover:bg-orange-500 transition-colors text-[#fff] text-2xl font-bold rounded-[8px] cursor-pointer"
				onClick={openModal}
			>
				{t('openModal')}
			</button>

			<Modal
				isModalOpen={isModalOpen}
				onCloseModal={closeModal}
			></Modal>

			<div className="mt-8 w-full max-w-2xl">
				<pre className="p-4 bg-gray-100 rounded text-sm text-gray-800 overflow-auto">
					{JSON.stringify(savedFilters, null, 2)}
				</pre>
			</div>
		</main>
	)
}
