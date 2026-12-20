'use client'

import type { PropsWithChildren } from 'react'
import { useCallback, useRef, useState } from 'react'

import { useOutsideClick } from '@/hooks/useOutsideClick'
import type { AnimationState, RouteState } from './types'

import { SubNavbarHandlersContext } from './SubNavbarHandlersContext'
import { SubNavbarRefContext } from './SubNavbarRefContext'
import { SubNavbarStateContext } from './SubNavbarStateContext'

const stateInitialValues: RouteState = {
	isSidebarOpen: false,
	isOpen: false,
	selectedRoute: null
}

const animationStateInitialValues: AnimationState = {
	isAnimating: false,
	status: 'idle'
}

export const SubNavbarContextProvider = ({ children }: PropsWithChildren) => {
	const [state, setState] = useState<RouteState>(stateInitialValues)

	const [animationState, setAnimationState] = useState<AnimationState>(
		animationStateInitialValues
	)

	const ref = useRef<HTMLDivElement | null>(null)

	const animationFadeInRef = useRef<ReturnType<typeof setTimeout> | null>(null)
	const animationFadeOutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

	const clearTimeouts = () => {
		if (animationFadeOutRef.current !== null) {
			clearTimeout(animationFadeOutRef.current)

			animationFadeOutRef.current = null
		}

		if (animationFadeInRef.current !== null) {
			clearTimeout(animationFadeInRef.current)

			animationFadeInRef.current = null
		}
	}

	const handleOutsideClick = useCallback(() => {
		if (!state.isSidebarOpen) return

		clearTimeouts()

		setAnimationState(animationStateInitialValues)

		setState({
			isSidebarOpen: false,
			isOpen: false,
			selectedRoute: null
		})
	}, [state.isSidebarOpen])

	const modifiedRef = useOutsideClick(handleOutsideClick, ref)

	const handleAnimationCloseTrigger = () => {
		clearTimeouts()

		setAnimationState({
			isAnimating: true,
			status: 'leave'
		})

		animationFadeOutRef.current = setTimeout(() => {
			animationFadeOutRef.current = null

			setState(stateInitialValues)
			setAnimationState(animationStateInitialValues)
		}, 200)
	}

	const handleSidebarState = useCallback(() => {
		clearTimeouts()

		setAnimationState({
			isAnimating: false,
			status: 'idle'
		})

		setState((prev) => ({
			...prev,
			selectedRoute: null,
			isSidebarOpen: !prev.isSidebarOpen
		}))
	}, [setState])

	const handleNavbarClick = useCallback(
		(route: string, baseHref: string) => {
			setState((prev) =>
				state.selectedRoute?.[0].routeName === route
					? stateInitialValues
					: {
							...prev,
							isOpen: true,
							selectedRoute: [
								{
									routeName: route,
									routeHref: baseHref,
									selectedChild: null
								}
							]
						}
			)
		},
		[state.selectedRoute]
	)

	const handleBackNavigation = useCallback(
		(callback?: () => void) => {
			clearTimeouts()

			const newRoute =
				state.selectedRoute && state.selectedRoute.length > 1
					? state?.selectedRoute?.slice(0, -1)
					: null

			if (!callback) {
				setState((prev) => ({
					...prev,
					selectedRoute: newRoute
				}))

				return
			}

			setAnimationState({
				isAnimating: true,
				status: 'enter'
			})

			animationFadeInRef.current = setTimeout(() => {
				if (callback) {
					setState((prev) => ({
						...prev,
						selectedRoute: newRoute
					}))

					callback()
				}

				setAnimationState(animationStateInitialValues)

				animationFadeInRef.current = null
			}, 250)
		},
		[state.selectedRoute]
	)

	const handleSubRouteEnter = useCallback(
		(
			route: string,
			layer: number,
			childIdx: number,
			addedHref: string,
			callback?: () => void
		) => {
			clearTimeouts()

			if (state.selectedRoute?.[layer]?.routeName === route) {
				setAnimationState(animationStateInitialValues)

				return
			}

			if (layer === 0) {
				if (state.selectedRoute === null) {
					setAnimationState({
						isAnimating: true,
						layer: layer + 1,
						status: 'enter'
					})

					if (!callback) handleNavbarClick(route, addedHref)

					animationFadeInRef.current = setTimeout(
						() => {
							if (callback) {
								handleNavbarClick(route, addedHref)
								callback()
							}

							setAnimationState(animationStateInitialValues)

							animationFadeInRef.current = null
						},
						callback ? 250 : 300
					)

					return
				}

				setAnimationState({
					isAnimating: true,
					status: 'change-in'
				})

				animationFadeOutRef.current = setTimeout(() => {
					handleNavbarClick(route, addedHref)
					setAnimationState({
						isAnimating: true,
						status: 'change-out'
					})

					animationFadeOutRef.current = null
				}, 150)

				animationFadeInRef.current = setTimeout(() => {
					setAnimationState(animationStateInitialValues)

					animationFadeInRef.current = null
				}, 300)

				return
			}

			const newRoute = state.selectedRoute
				? [
						...state.selectedRoute.slice(0, layer),
						{
							routeName: route,
							routeHref: `${state.selectedRoute[layer - 1].routeHref}${addedHref}`,
							selectedChild: null
						}
					]
				: null

			if (newRoute) newRoute[layer - 1] = { ...newRoute[layer - 1], selectedChild: childIdx }

			setAnimationState({
				isAnimating: true,
				status: 'change-out',
				layer: layer + 1
			})

			animationFadeOutRef.current = setTimeout(
				() => {
					setState((prev) => ({
						...prev,
						selectedRoute: newRoute
					}))

					if (callback) callback?.()
					setAnimationState({
						isAnimating: true,
						status: 'change-in',
						layer: layer + 1
					})

					animationFadeOutRef.current = null
				},
				callback ? 250 : 150
			)

			animationFadeInRef.current = setTimeout(() => {
				setAnimationState(animationStateInitialValues)

				animationFadeInRef.current = null
			}, 300)
		},
		[state.selectedRoute, handleNavbarClick]
	)

	return (
		<SubNavbarRefContext value={{ ref: modifiedRef }}>
			<SubNavbarHandlersContext
				value={{
					handleNavbarClick,
					handleOutsideClick,
					handleAnimationCloseTrigger,
					handleSubRouteEnter,
					handleSidebarState,
					handleBackNavigation
				}}
			>
				<SubNavbarStateContext value={{ state, setState, animationState }}>
					{children}
				</SubNavbarStateContext>
			</SubNavbarHandlersContext>
		</SubNavbarRefContext>
	)
}
