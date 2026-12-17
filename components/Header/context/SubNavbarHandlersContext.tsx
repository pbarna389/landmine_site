import { createContext } from 'react'

const subNavbarHandlersInitialState = {
	handleNavbarClick: (_route: string, _baseHref: string) => {},
	handleSidebarState: () => {},
	handleOutsideClick: () => {},
	handleAnimationCloseTrigger: () => {},
	handleSubRouteEnter: (
		_route: string,
		_layer: number,
		_idx: number,
		_addHref: string,
		_callback?: () => void
	) => {},
	handleBackNavigation: (_callback?: () => void) => {}
}

export const SubNavbarHandlersContext = createContext<
	typeof subNavbarHandlersInitialState
>(subNavbarHandlersInitialState)
