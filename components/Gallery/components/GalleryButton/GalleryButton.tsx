'use client'

import { Icons } from '@/components/Icons'

type GalleryButtonProps = {
	setSelectedIdx: (type: 'forward' | 'backward') => void
	type: 'forward' | 'backward'
}

export const GalleryButton = ({ type, setSelectedIdx }: GalleryButtonProps) => {
	const selectedBehavior = type === 'forward' ? 'chevronRight' : 'chevronLeft'
	const classNames =
		type === 'forward'
			? '-right-12.5 lg:-right-10 xl:right-0'
			: '-left-12.5 lg:-left-10 xl:left-0'

	return (
		<button
			className={`absolute z-1 rounded-full bg-black/5 p-2 top-1/2 cursor-pointer *:transition *:duration-200 *:fill-penta-main/75 hover:*:fill-penta-main hover:*:scale-120 ${classNames}`}
			type="button"
			aria-label={`Galéria mozgatása: ${type === 'forward' ? 'előre' : 'hátra'} `}
			onClick={() => setSelectedIdx(type)}
		>
			<Icons variants={selectedBehavior} size={30} />
		</button>
	)
}
