// 10-tooth hollow gear extruded along Z (160 vertices, 320 triangles)
const TEETH = 10
const SEGMENTS = TEETH * 4
const R_OUT = 190
const R_IN = 145
const R_HOLE = 70
const Z_FRONT = 1.5
const Z_BACK = 3.2
const CX = 135
const CY = 80

const vertices = []
const triangles = []

// Ring layout: [0..N-1] outer front, [N..2N-1] outer back, [2N..3N-1] hole front, [3N..4N-1] hole back
for (const [isHole, z] of [
	[false, Z_FRONT],
	[false, Z_BACK],
	[true, Z_FRONT],
	[true, Z_BACK],
]) {
	for (let i = 0; i < SEGMENTS; i++) {
		const angle = (i * 2 * Math.PI) / SEGMENTS
		const phase = i % 4
		const r = isHole ? R_HOLE : phase === 1 || phase === 2 ? R_OUT : R_IN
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

	// Outer tooth walls
	triangles.push([i, next, SEGMENTS + next])
	triangles.push([i, SEGMENTS + next, SEGMENTS + i])

	// Inner bore walls (normals point inward toward bore center)
	triangles.push([2 * SEGMENTS + next, 2 * SEGMENTS + i, 3 * SEGMENTS + i])
	triangles.push([2 * SEGMENTS + next, 3 * SEGMENTS + i, 3 * SEGMENTS + next])

	// Back face (+Z)
	triangles.push([SEGMENTS + i, SEGMENTS + next, 3 * SEGMENTS + next])
	triangles.push([SEGMENTS + i, 3 * SEGMENTS + next, 3 * SEGMENTS + i])
}

export { vertices, triangles }
