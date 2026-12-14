import {
	FilterChooseOption,
	FilterItem
} from '../../../shared/api/types/Filter'
import { SearchRequestFilter } from '../../../shared/api/types/SearchRequest/SearchRequestFilter'

export interface FilterOptionWithCheck extends FilterChooseOption {
	checked?: boolean
}

export interface FilterItemWithCheck extends Omit<FilterItem, 'options'> {
	options: FilterOptionWithCheck[]
}

export type FilterAction =
	| {
			type: 'toggle'
			filterInput: {
				itemId: string
				optionId: string
			}
	  }
	| {
			type: 'init'
			filterItems: FilterItemWithCheck[]
			savedFilters: SearchRequestFilter
	  }

export const ReduceFilter = (
	filterStates: FilterItemWithCheck[],
	action: FilterAction
): FilterItemWithCheck[] => {
	switch (action.type) {
		case 'init':
			return action.filterItems.map(filterItem => {
				const initFilters = action.savedFilters.find(item => {
					return item.id === filterItem.id
				})
				const selectedIds = initFilters ? initFilters.optionsIds : []
				const initOptions = filterItem.options.map(option => {
					const isChecked = selectedIds.includes(option.id)
					return { ...option, checked: isChecked }
				})
				return { ...filterItem, options: initOptions }
			})
		case 'toggle':
			return filterStates.map(filterItem => {
				const itemId = action.filterInput.itemId
				if (filterItem.id === itemId) {
					const optionId = action.filterInput.optionId
					const options = filterItem.options.map(option => {
						if (option.id === optionId) {
							return { ...option, checked: !option.checked }
						} else {
							return option
						}
					})
					return { ...filterItem, options: options }
				}
				return filterItem
			})
		default:
			return filterStates
	}
}
