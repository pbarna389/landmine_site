'use client'

import type { RefObject } from 'react'

// TODO: blogPost Modal Mobile view

type ModalClassNames = 'default' | 'music' | 'blogPost' | 'classroom'

const ModalClassNames: { [K in ModalClassNames]: string } = {
	default:
		'modal fixed -translate-1/2 top-1/2 left-1/2 w-9/10 h-9/10 m-0 border-0 max-w-none max-h-none',
	music:
		'opacity-0 backdrop:bg-transparent open:opacity-100 open:backdrop:bg-black/75 open:backdrop-blur-xl brightness-125 top-1/2 left-1/2 -translate-1/2 bg-transparent',
	blogPost:
		'overflow-hidden text-[18px] font-raleway outline-carousel outline-5 opacity-0 scale-y-0 open:scale-y-100 open:opacity-100 backdrop:bg-transparent open:backdrop:bg-black/50 open:backdrop-blur-3xl brightness-125 top-1/2 left-1/2 -translate-1/2 rounded-lg',
	classroom:
		'outline-white/50 outline-5 backdrop:bg-black/60 backdrop:backdrop-blur-sm bg-neutral-950/50 opacity-0 scale-y-0 brightness-125 top-1/2 left-1/2 -translate-1/2 rounded-xl open:scale-y-100 open:opacity-100'
}

type ModalProps = React.PropsWithChildren & {
	ref: RefObject<HTMLDialogElement | null>
	modalClass?: ModalClassNames
	onCloseComplete?: () => void
	onPointerDown?: (e: React.PointerEvent<HTMLDialogElement>) => void
}

export const Modal = ({
	children,
	ref,
	onPointerDown,
	onCloseComplete,
	modalClass = 'default'
}: ModalProps) => {
	const selectedModalClass = ModalClassNames[modalClass]

	return (
		<dialog
			closedby="closerequest"
			onPointerDown={onPointerDown}
			onClose={onCloseComplete}
			className={`${ModalClassNames.default} ${selectedModalClass}`}
			ref={ref}
		>
			{children}
		</dialog>
	)
}
