'use client'

import { ERROR_MESSAGE_VARIANTS } from './constants/constants'

import type { FormVariants } from './type'

type ErrorMessageProps = { id: string; message: string; variant: FormVariants }

export const ErrorMessage = ({ id, message, variant }: ErrorMessageProps) => {
	return (
		<p id={id} className={`${ERROR_MESSAGE_VARIANTS[variant]}`}>
			{message}
		</p>
	)
}
