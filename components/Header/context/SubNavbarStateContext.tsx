'use client'

import { createContext } from 'react'

import type { RouteState } from './types'

const subNavbarStateInitialValues: {
	animationState: { isAnimating: boolean }
	setState: React.Dispatch<React.SetStateAction<RouteState>>
	state: RouteState
} = {
	animationState: { isAnimating: false },
	state: { selectedRoute: null, isOpen: false, isSidebarOpen: false },
	setState: () => {}
}

export const SubNavbarStateContext = createContext<typeof subNavbarStateInitialValues>(
	subNavbarStateInitialValues
)
