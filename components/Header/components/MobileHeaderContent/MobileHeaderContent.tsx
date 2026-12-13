'use client'

import { useBreakpointChecker } from '@/hooks/useBreakpointChecker'

import { MobileNavbar } from './MobileNavbar'
import { SubNavbarContextProvider } from '../../context'

export const MobileHeaderContent = () => {
	const isMobile = useBreakpointChecker()

	if (!isMobile) return

	return (
		<>
			<SubNavbarContextProvider>
				<MobileNavbar />
			</SubNavbarContextProvider>
		</>
	)
}
