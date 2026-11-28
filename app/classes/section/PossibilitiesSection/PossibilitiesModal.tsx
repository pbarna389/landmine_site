'use client'

import { Gallery, Modal } from '@/components'
import { useModal } from '@/hooks/useModal'
import type { GalleryRelatedProps } from '@/types'

type PossibilitiesModalProps = GalleryRelatedProps

export const PossibilitiesModal = ({ images, changeTime }: PossibilitiesModalProps) => {
	const { ref, onCloseComplete, handleModalStatus, handleOutsideClick } = useModal({
		shouldTravelBack: false
	})

	return (
		<>
			<button
				className='capitalize group/button text-[16px] p-1.5 border cursor-pointer border-hover w-fit rounded transition-colors bg-transparent duration-300 hover:bg-hover hover:text-white active:bg-hover active:text-white focus:bg-hover focus:text-white target:bg-hover target:text-white focus-visible:bg-hover focus-visible:text-white"'
				type="button"
				aria-label="open possibilities classroom modal"
				onClick={handleModalStatus}
			>
				Studio-képek
			</button>
			<Modal
				ref={ref}
				modalClass="classroom"
				onPointerDown={handleOutsideClick}
				onCloseComplete={onCloseComplete}
			>
				<button
					aria-label="Galéria bezárása"
					className="fixed z-2 top-2.5 right-5 w-10 h-10 cursor-pointer before:fixed before:w-10 before:rotate-45 before:bg-penta-main before:h-1 before:top-7 before:right-5 before:transition-['scale'] before:scale-75 hover:before:scale-100 after:fixed after:w-10 after:-rotate-45 after:bg-penta-main after:h-1 after:top-7 after:right-5 after:transition-['scale'] after:scale-75 hover:after:scale-100"
					type="button"
					onClick={handleModalStatus}
				/>
				<div className="h-full flex min-h-0 overflow-y-auto">
					<Gallery images={images} changeTime={changeTime} />
				</div>
			</Modal>
		</>
	)
}
