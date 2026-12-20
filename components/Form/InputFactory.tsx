'use client'

import type { FieldError, FieldValues, Path, UseFormRegister } from 'react-hook-form'

import { CLASS_VARIANTS, STATUS_CLASS_VARIANTS } from './constants/constants'
import type { InputKeysType } from '@/types'

import { ErrorMessage } from './ErrorMessage'
import type { FormVariants } from './type'

type InputFactoryProps<T extends FieldValues> = {
	inputDetails: { label: string; name: Path<T>; placeholder: string; type: InputKeysType }
	isDirty: boolean
	isDisabled: boolean
	isValid: boolean
	register: UseFormRegister<T>
	error?: FieldError
	variant?: FormVariants
}

export const InputFactory = <T extends FieldValues>({
	inputDetails,
	isDisabled,
	isDirty,
	isValid,
	register,
	error,
	variant = 'default'
}: InputFactoryProps<T>) => {
	const inputClasses = `${CLASS_VARIANTS[variant].inputClasses} ${error ? `${STATUS_CLASS_VARIANTS[variant].inputClasses.error}` : ''} ${isDirty && !error ? `${STATUS_CLASS_VARIANTS[variant].inputClasses.success}` : ''} ${isValid && !error ? `${STATUS_CLASS_VARIANTS[variant].inputClasses.success}` : ''}`

	const labelClasses = `${CLASS_VARIANTS[variant].labelClasses}`

	const spanClasses = `${CLASS_VARIANTS[variant].spanClasses} ${error ? `${STATUS_CLASS_VARIANTS[variant].spanClasses.error}` : ''} ${isValid && !error ? `${STATUS_CLASS_VARIANTS[variant].spanClasses.success}` : ''}`

	const errorId = `${inputDetails.name}-error`

	switch (inputDetails.type) {
		case 'text': {
			return (
				<label className={labelClasses}>
					<span className={spanClasses}>{inputDetails.label}:</span>
					<input
						aria-invalid={!!error}
						aria-errormessage={error && errorId}
						className={inputClasses}
						type={inputDetails.type}
						disabled={isDisabled}
						placeholder={inputDetails.placeholder}
						{...register(inputDetails.name)}
					/>
					{typeof error?.message === 'string' && (
						<ErrorMessage id={errorId} message={error.message} variant={variant} />
					)}
				</label>
			)
		}
		case 'email': {
			return (
				<label className={labelClasses}>
					<span className={spanClasses}>{inputDetails.label}:</span>
					<input
						aria-invalid={!!error}
						aria-errormessage={error && errorId}
						type={inputDetails.type}
						className={inputClasses}
						disabled={isDisabled}
						placeholder={inputDetails.placeholder}
						{...register(inputDetails.name)}
					/>
					{typeof error?.message === 'string' && (
						<ErrorMessage id={errorId} message={error.message} variant={variant} />
					)}
				</label>
			)
		}
		case 'textarea': {
			return (
				<label className={labelClasses}>
					<span className={spanClasses}>{inputDetails.label}:</span>
					<textarea
						aria-invalid={!!error}
						rows={4}
						aria-errormessage={error && errorId}
						className={`${inputClasses} h-4/5`}
						disabled={isDisabled}
						placeholder={inputDetails.placeholder}
						{...register(inputDetails.name)}
					/>
					{typeof error?.message === 'string' && (
						<ErrorMessage id={errorId} message={error.message} variant={variant} />
					)}
				</label>
			)
		}
		default: {
			const exhaustiveCheck: never = inputDetails.type

			return exhaustiveCheck
		}
	}
}
