import { ReactElement, useLayoutEffect, useReducer, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useQuery } from '@tanstack/react-query'

import { FilterType } from '../../../shared/api/types/Filter'
import { SearchRequestFilter } from '../../../shared/api/types/SearchRequest/SearchRequestFilter'
import { useFilterCache } from '../../../store/useFilterCache'
import { CloseButton } from './CloseButton'
import { ConfirmDialog } from './ConfirmDialog'
import { FilterSection } from './FilterSection'
import { FilterItemWithCheck, ReduceFilter } from './ReduceFilter'

interface ModalFilterProps {
	isModalOpen: boolean
	onCloseModal: () => void
}

export const Modal = ({
	isModalOpen,
	onCloseModal
}: ModalFilterProps): ReactElement | null => {
	const {
		data: filterItems,
		isPending,
		isError
	} = useQuery({
		queryKey: ['filter-items'],
		queryFn: async (): Promise<FilterItemWithCheck[]> => {
			const { default: filterData } = await import(
				'../../../shared/temp/filterData.json'
			)

			return filterData.filterItems.map(item => ({
				...item,
				type: FilterType.OPTION
			}))
		},
		enabled: isModalOpen,
		staleTime: Infinity
	})

	const [filters, dispatchFilter] = useReducer(ReduceFilter, [])
	const { savedFilters, setSavedFilters } = useFilterCache()
	const [isConfirmOpen, setIsConfirmOpen] = useState(false)
	const { t } = useTranslation('filter')

	useLayoutEffect(() => {
		if (isModalOpen && filterItems) {
			dispatchFilter({ type: 'init', filterItems, savedFilters })
			setIsConfirmOpen(false)
		}
	}, [isModalOpen, filterItems, savedFilters])

	if (!isModalOpen) {
		return null
	}

	const handleConfirmApply = () => {
		const result: SearchRequestFilter = []
		filters.forEach(filterItem => {
			if (filterItem.type !== FilterType.OPTION) {
				return
			}
			const selected: string[] = []
			filterItem.options.forEach(option => {
				if (option.checked) {
					selected.push(option.id)
				}
			})
			if (selected.length > 0) {
				result.push({
					id: filterItem.id,
					type: FilterType.OPTION,
					optionsIds: selected
				})
			}
		})
		setSavedFilters(result)
		setIsConfirmOpen(false)
		onCloseModal()
	}

	const handleCancelConfirm = () => {
		setIsConfirmOpen(false)
		onCloseModal()
	}

	const hasSelectedFilters = filters.some(filterItem => {
		return filterItem.options.some(option => {
			return option.checked === true
		})
	})

	const hasSavedFilters = savedFilters.length > 0

	const isApplyDisabled =
		isPending || isError || (!hasSelectedFilters && !hasSavedFilters)

	return (
		<>
			<div
				id="modalFilter"
				className="fixed inset-0 z-40 overflow-y-auto bg-black/30 px-4 py-4 backdrop-blur-sm lg:py-[80px]"
			>
				<div className="mx-auto w-full max-w-[1280px] rounded-[16px] bg-white px-4 pb-8 sm:px-9">
					<header className="relative border-b border-gray-300 px-12 pb-5 pt-8 text-center">
						<h3 className="text-3xl font-bold">{t('selectFilters')}</h3>
						<CloseButton
							id="closeModal"
							onClose={onCloseModal}
						></CloseButton>
					</header>

					{isPending && <p role="status">{t('loading')}</p>}
					{isError && <p role="alert">{t('loadError')}</p>}

					<div className="w-full divide-y divide-gray-300">
						{filters.map(filterItem => {
							return (
								<FilterSection
									key={filterItem.id}
									filterItem={filterItem}
									dispatchFilter={dispatchFilter}
								></FilterSection>
							)
						})}
					</div>

					<footer className="mt-6 grid w-full items-center gap-3 border-t border-gray-300 pt-4 sm:grid-cols-3">
						<button
							type="button"
							disabled={isApplyDisabled}
							onClick={() => setIsConfirmOpen(true)}
							className={`h-[64px] w-[184px] max-w-full justify-self-center rounded-[16px] text-sm font-semibold text-white sm:col-start-2 ${
								isApplyDisabled
									? 'cursor-not-allowed bg-gray-200'
									: 'cursor-pointer bg-[#FF5F00]'
							}`}
						>
							{t('apply')}
						</button>

						<button
							type="button"
							disabled={!filterItems || !hasSelectedFilters}
							onClick={() => {
								if (filterItems) {
									dispatchFilter({
										type: 'init',
										filterItems,
										savedFilters: []
									})
								}
							}}
							className="justify-self-center text-sm text-teal-700 underline disabled:text-gray-400 sm:col-start-3 sm:justify-self-end cursor-pointer"
						>
							{t('clearAll')}
						</button>
					</footer>
				</div>
			</div>

			<ConfirmDialog
				isConfirmOpen={isConfirmOpen}
				onConfirm={handleConfirmApply}
				onCancel={handleCancelConfirm}
			></ConfirmDialog>
		</>
	)
}
