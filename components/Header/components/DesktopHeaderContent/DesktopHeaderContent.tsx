'use client'

import { useBreakpointChecker } from '@/hooks/useBreakpointChecker'

import { DesktopNavbar } from './DesktopNavbar'
import { SubNavbarContextProvider } from '../../context'

export const DesktopHeaderContent = () => {
	const isMobile = useBreakpointChecker()

	if (isMobile) return

	return (
		<>
			<SubNavbarContextProvider>
				<DesktopNavbar />
			</SubNavbarContextProvider>
		</>
	)
}
