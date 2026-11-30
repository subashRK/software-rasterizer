// 4-tier stepped pyramid (ziggurat) stepping toward the camera (32 vertices, 48 triangles)
const CX = 220
const CY = 145
const TIERS = [
	{ half: 210, zFront: 2.8, zBack: 3.5 },
	{ half: 155, zFront: 2.3, zBack: 2.8 },
	{ half: 105, zFront: 1.8, zBack: 2.3 },
	{ half: 55, zFront: 1.3, zBack: 1.8 },
]

const vertices = []
const triangles = []

TIERS.forEach(({ half, zFront, zBack }) => {
	const base = vertices.length
	const corners = [
		[-half, -half],
		[half, -half],
		[half, half],
		[-half, half],
	]

	for (const [dx, dy] of corners) vertices.push([CX + dx, CY + dy, zFront])
	for (const [dx, dy] of corners) vertices.push([CX + dx, CY + dy, zBack])

	// Front (-Z) and back (+Z) faces
	triangles.push([base + 0, base + 2, base + 1], [base + 0, base + 3, base + 2])
	triangles.push([base + 4, base + 5, base + 6], [base + 4, base + 6, base + 7])

	// Four side walls
	for (let k = 0; k < 4; k++) {
		const nk = (k + 1) % 4
		triangles.push([base + k, base + nk, base + 4 + nk])
		triangles.push([base + k, base + 4 + nk, base + 4 + k])
	}
})

export { vertices, triangles }
