'use client'

import Image from 'next/image'

import type { GalleryRelatedProps } from '@/types'

type GalleryImageSelectorProps = Pick<GalleryRelatedProps, 'images'> & {
	selectedIdx: number
	selectExactIdx: (idx: number) => void
}

export const GalleryImageSelector = ({
	images,
	selectedIdx,
	selectExactIdx
}: GalleryImageSelectorProps) => {
	return (
		<div className="flex flex-row flex-nowrap gap-10 select-none">
			{images.map((image, idx) => (
				<button
					aria-label={`Galéria kép kiválasztása: ${image.alt}`}
					aria-pressed={selectedIdx === idx}
					type="button"
					className={`w-30 h-20 relative transitions-['brightness'] cursor-pointer duration-200 hover:scale-110`}
					key={`gallery-image-selector-image-${image.alt}`}
					onClick={() => selectExactIdx(idx)}
				>
					<Image
						className={`rounded-sm transition-all outline-4 hover:opacity-100 duration-300 ${selectedIdx === idx ? 'outline-penta-main scale-120 opacity-100' : 'outline-transparent opacity-60'}`}
						src={image.src.src}
						alt={image.alt}
						fill
					/>
				</button>
			))}
		</div>
	)
}
