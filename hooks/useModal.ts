import { usePathname, useRouter } from 'next/navigation'

import { useCallback, useEffect, useRef, useState } from 'react'

import { NAVIGATION_NAVBAR_ID_REFERENCE } from '@/constants/constants'

import { useBreakpointChecker } from './useBreakpointChecker'
import { useDisableScrolling } from './useDisableScrolling'

// TODO: Find a solution for firefox to handle the closing animations

const timeoutTime = 400

export function useModal({ shouldTravelBack = false }: { shouldTravelBack: boolean }) {
	const router = useRouter()
	const pathName = usePathname()

	const currentPath = pathName.split('/').slice(1)

	const lastElement = currentPath.pop()

	const prevPath = currentPath.join('/')

	const [isOpen, setIsOpen] = useState<boolean>(false)
	const isMobile = useBreakpointChecker()
	const ref = useRef<HTMLDialogElement>(null)

	const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null)

	useDisableScrolling(isOpen)

	useEffect(() => {
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current)
		}
	}, [])

	const onCloseComplete = () => {
		if (ref.current?.open || !ref.current) return

		if (timeoutRef.current) clearTimeout(timeoutRef.current)

		setIsOpen(false)

		if (shouldTravelBack) {
			const hash =
				lastElement && document.getElementById(lastElement)
					? lastElement
					: NAVIGATION_NAVBAR_ID_REFERENCE

			timeoutRef.current = setTimeout(() => {
				router.replace(`/${prevPath}#${hash}`)
			}, timeoutTime)
		}
	}

	const handleModalStatus = useCallback(() => {
		if (!ref.current) return

		if (!isOpen) {
			setIsOpen(true)
			ref.current.showModal()
		} else {
			ref.current.close()
		}
	}, [isOpen])

	const handleOutsideClick = useCallback(
		(e: React.PointerEvent<HTMLDialogElement>) => {
			const { clientX, clientY } = e

			const dialog = e.currentTarget
			const rect = dialog.getBoundingClientRect()

			const clickedBackdrop =
				clientX < rect.left ||
				clientX > rect.right ||
				clientY < rect.top ||
				clientY > rect.bottom

			if (clickedBackdrop) {
				handleModalStatus()
			}
		},
		[handleModalStatus]
	)

	return {
		ref,
		isOpen,
		isMobile,
		handleModalStatus,
		handleOutsideClick,
		onCloseComplete,
		setIsOpen,
		modalRouter: router
	}
}
