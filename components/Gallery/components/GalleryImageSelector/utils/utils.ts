export const getRectCalculations = (
	containerElement: DOMRect,
	selectedElement: DOMRect
) => {
	const distance = selectedElement.left - containerElement.left

	const selectedCenter = distance + selectedElement.width / 2
	const containerCenter = containerElement.width / 2

	return { selectedCenter, containerCenter }
}
