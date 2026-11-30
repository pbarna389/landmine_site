'use client'

import Image from 'next/image'

import { useEffect, useRef } from 'react'

import { getRectCalculations } from './utils'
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
	const containerRef = useRef<HTMLDivElement | null>(null)
	const selectedRef = useRef<HTMLButtonElement | null>(null)

	useEffect(() => {
		const containerRect = containerRef.current?.getBoundingClientRect()
		const selectedRect = selectedRef.current?.getBoundingClientRect()

		if (!selectedRect || !containerRect) return

		const { selectedCenter, containerCenter } = getRectCalculations(
			containerRect,
			selectedRect
		)

		const scrollDistance = selectedCenter - containerCenter

		if (Math.abs(scrollDistance) < 1) return

		containerRef.current?.scrollBy({
			left: scrollDistance,
			behavior: 'smooth'
		})
	}, [selectedIdx])

	const handleScrollEnd = (e: React.UIEvent<HTMLDivElement, UIEvent>) => {
		const containerRect = containerRef.current?.getBoundingClientRect()

		if (!containerRect) return

		const { children } = e.currentTarget
		const selectedThumbnail = [...children].reduce<{ minDistance: number; newIdx: number }>(
			(obj, curr, idx) => {
				const thumbnailRect = curr.getBoundingClientRect()

				const { selectedCenter: thumbnailCenter, containerCenter } = getRectCalculations(
					containerRect,
					thumbnailRect
				)

				const scrollDistance = Math.abs(thumbnailCenter - containerCenter)

				if (scrollDistance < obj.minDistance) {
					return {
						minDistance: scrollDistance,
						newIdx: idx
					}
				}

				return obj
			},
			{ minDistance: Number.POSITIVE_INFINITY, newIdx: -1 }
		)

		if (selectedThumbnail.newIdx !== -1 && selectedThumbnail.newIdx !== selectedIdx) {
			selectExactIdx(selectedThumbnail.newIdx)
		}
	}

	return (
		<div
			ref={containerRef}
			className="flex flex-row flex-nowrap gap-[12.5%] sm:gap-10 items-center h-full sm:h-35 overflow-x-auto overflow-y-hidden w-full min-w-0 select-none scrollbar-none snap-x snap-mandatory"
			onScrollEnd={handleScrollEnd}
		>
			{images.map((image, idx) => (
				<button
					ref={idx === selectedIdx ? selectedRef : null}
					aria-label={`Galéria kép kiválasztása: ${image.alt}`}
					aria-pressed={selectedIdx === idx}
					type="button"
					className={`w-3/4 h-1/2 relative shrink-0 snap-center transition cursor-pointer duration-200 first:ml-[12.5%] last:mr-[12.5%] sm:first:ml-[calc(50%-3.75rem)] sm:last:mr-[calc(50%-3.75rem)] hover:scale-110 sm:w-30 sm:h-20`}
					key={`gallery-image-selector-image-${image.alt}`}
					onClick={() => selectExactIdx(idx)}
				>
					<Image
						className={`rounded-sm transition-all outline-4 hover:opacity-100 duration-300 ${selectedIdx === idx ? 'outline-penta-main scale-105 sm:scale-120 opacity-100' : 'outline-transparent opacity-60'}`}
						src={image.src.src}
						alt={image.alt}
						fill
					/>
				</button>
			))}
		</div>
	)
}
