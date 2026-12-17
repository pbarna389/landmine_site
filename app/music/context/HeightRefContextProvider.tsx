'use client'

import type { PropsWithChildren } from 'react'

import { useResizedContentOffset } from '@/hooks/useResizedContentOffset'

import { ContentValueContext } from './ContentValueContext'
import { HeightRefContext } from './HeightRefContext'

export const HeightRefContextProvider = ({ children }: PropsWithChildren) => {
	const { ref, contentHeight } = useResizedContentOffset<HTMLDivElement>(true)

	return (
		<>
			<HeightRefContext value={ref}>
				<ContentValueContext value={contentHeight}>{children}</ContentValueContext>
			</HeightRefContext>
		</>
	)
}
