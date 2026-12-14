import { ReactElement } from 'react'

import { InfoButton } from './InfoButton'
import { FilterAction, FilterItemWithCheck } from './ReduceFilter'

interface FilterSectionProps {
	filterItem: FilterItemWithCheck
	dispatchFilter: React.Dispatch<FilterAction>
}

export const FilterSection = ({
	filterItem,
	dispatchFilter
}: FilterSectionProps): ReactElement | null => {
	if (filterItem.type !== 'OPTION') {
		return null
	}

	return (
		<section className="py-6">
			<div className="m-2 p-2">
				<h3 className="mb-5 text-2xl font-semibold flex items-center gap-2">
					{filterItem.name}
					<span>
						{filterItem.description && (
							<InfoButton text={filterItem.description}></InfoButton>
						)}
					</span>
				</h3>

				<ul
					id={filterItem.id}
					className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3"
				>
					{filterItem.options.map(option => {
						return (
							<li
								key={option.id}
								className="flex items-start gap-2"
							>
								<input
									type="checkbox"
									id={option.id}
									name={option.id}
									value={option.id}
									className="mt-1.5 h-4 w-4 shrink-0 rounded border-gray-300 cursor-pointer"
									onChange={() => {
										dispatchFilter({
											type: 'toggle',
											filterInput: {
												itemId: filterItem.id,
												optionId: option.id
											}
										})
									}}
									checked={Boolean(option.checked)}
								/>
								<label
									htmlFor={option.id}
									className="cursor-pointer"
								>
									{option.name}
									{option.description && (
										<span className="ml-2 inline-flex align-middle">
											<InfoButton text={option.description}></InfoButton>
										</span>
									)}
								</label>
							</li>
						)
					})}
				</ul>
			</div>
		</section>
	)
}
