export type SelectedRouteType = {
	routeHref: string
	routeName: string | null
	selectedChild: number | null
}

export type RouteState = {
	isOpen: boolean
	isSidebarOpen: boolean
	selectedRoute: null | SelectedRouteType[]
}

export type AnimationState = {
	isAnimating: boolean
	status: 'enter' | 'leave' | 'change-in' | 'change-out' | 'idle'
	layer?: number
}
