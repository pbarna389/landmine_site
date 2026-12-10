'use client'

import { createContext } from 'react'

import type { RouteState } from './types'

const subNavbarStateInitialValues: {
	animationState: {
		isAnimating: boolean
		status: 'idle' | 'enter' | 'leave' | 'change-in' | 'change-out'
	}
	setState: React.Dispatch<React.SetStateAction<RouteState>>
	state: RouteState
} = {
	animationState: { isAnimating: false, status: 'idle' },
	state: { selectedRoute: null, isOpen: false, isSidebarOpen: false },
	setState: () => {}
}

export const SubNavbarStateContext = createContext<typeof subNavbarStateInitialValues>(
	subNavbarStateInitialValues
)
