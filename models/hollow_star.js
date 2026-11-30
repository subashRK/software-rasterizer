// Hollow 6-point star prism extruded along Z (48 vertices, 96 triangles)
const POINTS = 6
const SEGMENTS = POINTS * 2
const R_OUT = 200
const R_IN = 105
const R_HOLE = 55
const Z_FRONT = 1.4
const Z_BACK = 3.2
const CX = 145
const CY = 90

const vertices = []
const triangles = []

for (const [isHole, z] of [
	[false, Z_FRONT],
	[false, Z_BACK],
	[true, Z_FRONT],
	[true, Z_BACK],
]) {
	for (let i = 0; i < SEGMENTS; i++) {
		const angle = (i * 2 * Math.PI) / SEGMENTS - Math.PI / 2
		const r = isHole ? R_HOLE : i % 2 === 0 ? R_OUT : R_IN
		vertices.push([
			+(CX + r * Math.cos(angle)).toFixed(2),
			+(CY + r * Math.sin(angle)).toFixed(2),
			z,
		])
	}
}

for (let i = 0; i < SEGMENTS; i++) {
	const next = (i + 1) % SEGMENTS

	// Front face (-Z)
	triangles.push([2 * SEGMENTS + i, next, i])
	triangles.push([2 * SEGMENTS + i, 2 * SEGMENTS + next, next])

	// Outer star walls
	triangles.push([i, next, SEGMENTS + next])
	triangles.push([i, SEGMENTS + next, SEGMENTS + i])

	// Inner hole walls
	triangles.push([2 * SEGMENTS + next, 2 * SEGMENTS + i, 3 * SEGMENTS + i])
	triangles.push([2 * SEGMENTS + next, 3 * SEGMENTS + i, 3 * SEGMENTS + next])

	// Back face (+Z)
	triangles.push([SEGMENTS + i, SEGMENTS + next, 3 * SEGMENTS + next])
	triangles.push([SEGMENTS + i, 3 * SEGMENTS + next, 3 * SEGMENTS + i])
}

export { vertices, triangles }
