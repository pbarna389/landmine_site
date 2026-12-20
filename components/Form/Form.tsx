'use client'

import { startTransition, useActionState, useEffect } from 'react'

import type { DefaultValues, FieldValues, Path } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import type { ZodType } from 'zod'

import { BUTTON_CLASS_VARIANTS, FORM_CLASS_VARIANTS } from './constants/constants'
import type { ActionStateType, InputKeysType } from '@/types'

import { InputFactory } from './InputFactory'
import type { FormVariants } from './type'

//TODO: update the status update presentation
//TODO: implement rate limiting

type FormProps<T extends FieldValues, State extends ActionStateType> = {
	action: (previousState: Awaited<State>, data: T) => Promise<State>
	defaultValues: DefaultValues<T>
	initialState: Awaited<State>
	inputs: { label: string; name: Path<T>; placeholder: string; type: InputKeysType }[]
	messageTexts: { error: string; submit: string; success: string }
	schema: ZodType<T, T>
	variant?: FormVariants
}

export const Form = <T extends FieldValues, State extends ActionStateType>({
	defaultValues,
	inputs,
	schema,
	initialState,
	messageTexts,
	action,
	variant = 'default'
}: FormProps<T, State>) => {
	const [state, submitAction, isPending] = useActionState<State, T>(action, initialState)

	const { register, handleSubmit, getFieldState, formState, reset } = useForm<T>({
		mode: 'all',
		defaultValues,
		resolver: zodResolver(schema)
	})

	useEffect(() => {
		if (state.status === 'success') {
			reset()
		}
	}, [state, reset])

	const onSubmit = handleSubmit((data) => {
		startTransition(() => submitAction(data))
	})

	return (
		<form
			className={`${FORM_CLASS_VARIANTS[variant]}`}
			onSubmit={onSubmit}
			autoComplete="off"
		>
			{inputs.map((input) => {
				const { error, isDirty } = getFieldState(input.name, formState)

				return (
					<InputFactory
						key={`form-input-factory-${input.name}`}
						inputDetails={input}
						isDisabled={isPending}
						isDirty={isDirty}
						isValid={formState.isValid}
						register={register}
						error={error}
						variant={variant}
					/>
				)
			})}
			<button
				className={`${BUTTON_CLASS_VARIANTS[variant]}`}
				disabled={isPending || !formState.isValid}
				type="submit"
			>
				{messageTexts.submit}
			</button>
			{state.status === 'error' && (
				<p className="absolute -translate-x-1/2 bottom-15 left-1/2 text-red-700">
					{messageTexts.error}: {state.message}
				</p>
			)}
			{state.status === 'success' && (
				<p className="absolute -translate-x-1/2 bottom-15 left-1/2 text-emerald-700">
					{messageTexts.success}
				</p>
			)}
		</form>
	)
}
