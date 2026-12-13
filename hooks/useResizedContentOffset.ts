import { useLayoutEffect, useRef, useState } from 'react'

export const useResizedContentOffset = (isMounted: boolean) => {
	const [contentHeight, setContentHeight] = useState({ value: 0 })

	const ref = useRef<HTMLDivElement | null>(null)

	useLayoutEffect(() => {
		const element = ref.current

		if (!element || !isMounted) return

		const resizeObserver = new ResizeObserver(() => {
			setContentHeight({ value: element.offsetHeight })
		})

		resizeObserver.observe(element, { box: 'border-box' })

		setContentHeight({ value: element.offsetHeight })

		return () => resizeObserver.disconnect()
	}, [isMounted])

	return { ref, contentHeight }
}
