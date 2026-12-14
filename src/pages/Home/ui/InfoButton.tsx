import { ReactElement } from 'react'

interface InfoButtonProps {
	text: string
}

export const InfoButton = ({ text }: InfoButtonProps): ReactElement | null => {
	if (!text) {
		return null
	}

	return (
		<span className="relative inline-flex items-center group cursor-pointer">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 16 16"
				className="text-gray-400 hover:text-gray-600 h-4 w-4 transition-colors"
			>
				<path
					fill="currentColor"
					d="M8 12.28c.308 0 .558-.25.558-.56V7.257a.558.558 0 0 0-1.116 0v4.465c0 .308.25.558.558.558Zm0-8a.744.744 0 1 1 0 1.487.744.744 0 0 1 0-1.488Z"
				></path>
				<path
					fill="currentColor"
					fillRule="evenodd"
					d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.884a6.884 6.884 0 1 0 0 13.768A6.884 6.884 0 0 0 8 1.116Z"
					clipRule="evenodd"
				></path>
			</svg>
			<span
				role="tooltip"
				className="
                    pointer-events-none
                    invisible opacity-0 group-hover:visible group-hover:opacity-100
                    transition-opacity duration-200
                    absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-10
                    w-max max-w-xs px-2.5 py-1.5
                    rounded bg-gray-50 text-gray-800 text-xs shadow-lg
                "
			>
				{text}
			</span>
		</span>
	)
}
