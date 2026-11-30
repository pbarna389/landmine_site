'use client'

// TODO: update the visual representation

import Image from 'next/image'

import { useEffect, useRef, useState } from 'react'

import { GalleryButton, GalleryImageSelector } from './components'
import { useBreakpointChecker } from '@/hooks/useBreakpointChecker'
import type { GalleryRelatedProps } from '@/types'

type GalleryProps = GalleryRelatedProps

export const Gallery = ({ images, changeTime = 500 }: GalleryProps) => {
	const [selectedIdx, setSelectedIdx] = useState<number>(0)
	const [nextIdx, setNextIdx] = useState<number>(0)
	const [isTransitioning, setIsTransitioning] = useState<boolean>(false)

	const timeoutRef = useRef<NodeJS.Timeout | null>(null)

	const isMobile = useBreakpointChecker(641)

	useEffect(() => {
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current)
		}
	}, [])

	const selectExactIdx = (idx: number) => {
		if (nextIdx === idx) return

		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
		}

		setNextIdx(idx)
		setIsTransitioning(true)

		timeoutRef.current = setTimeout(() => {
			setSelectedIdx(idx)
			setIsTransitioning(false)
		}, changeTime)
	}

	const handleIdxUpdate = (type: 'forward' | 'backward') => {
		const newIdx =
			type === 'forward'
				? (nextIdx + 1) % images.length
				: (nextIdx - 1 + images.length) % images.length

		selectExactIdx(newIdx)
	}

	if (!images.length) {
		return <div>Nincsenek megjeleníthető képek</div>
	}

	return (
		<div className="w-full flex flex-col-reverse gap-7.5 sm:flex-col items-center justify-center p-5">
			{!isMobile && (
				<div className={`relative w-[85%] h-75 sm:w-[50vw] sm:h-[50vh]`}>
					<GalleryButton setSelectedIdx={handleIdxUpdate} type="forward" />
					<GalleryButton setSelectedIdx={handleIdxUpdate} type="backward" />
					<div
						className={`relative w-full h-full transition ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
						style={{ transitionDuration: `${changeTime}ms` }}
					>
						<Image
							className="select-none object-contain"
							src={images[selectedIdx].src.src}
							alt={images[selectedIdx].alt}
							fill
						/>
					</div>
				</div>
			)}
			<p className="font-semibold text-white select-none">
				{nextIdx + 1} / {images.length}
			</p>

			<GalleryImageSelector
				images={images}
				selectedIdx={nextIdx}
				selectExactIdx={selectExactIdx}
			/>
		</div>
	)
}
