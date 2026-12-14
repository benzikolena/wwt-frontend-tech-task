import { create } from 'zustand'

import { SearchRequestFilter } from '../shared/api/types/SearchRequest/SearchRequestFilter'

interface FilterCache {
	savedFilters: SearchRequestFilter
	setSavedFilters: (filters: SearchRequestFilter) => void
}

export const useFilterCache = create<FilterCache>(set => {
	return {
		savedFilters: [],
		setSavedFilters: filters => set({ savedFilters: filters })
	}
})
