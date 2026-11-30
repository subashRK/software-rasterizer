// 24x12 torus mesh (288 vertices, 576 triangles)
// Stress-tests curved 3D shading and Z-buffer occlusion across overlapping rings
const U_SEGS = 24
const V_SEGS = 12
const MAJOR_R = 150
const MINOR_R = 55
const Z_CENTER = 2.2
const Z_RADIUS = 0.6

const vertices = []
const triangles = []

for (let i = 0; i < U_SEGS; i++) {
	const u = (i * 2 * Math.PI) / U_SEGS
	for (let j = 0; j < V_SEGS; j++) {
		const v = (j * 2 * Math.PI) / V_SEGS
		const ring = MAJOR_R + MINOR_R * Math.cos(v)
		vertices.push([
			+(ring * Math.cos(u)).toFixed(2),
			+(ring * Math.sin(u)).toFixed(2),
			+(Z_CENTER + Z_RADIUS * Math.sin(v)).toFixed(3),
		])
	}
}

for (let i = 0; i < U_SEGS; i++) {
	const ni = (i + 1) % U_SEGS
	for (let j = 0; j < V_SEGS; j++) {
		const nj = (j + 1) % V_SEGS
		const a = i * V_SEGS + j
		const b = ni * V_SEGS + j
		const c = ni * V_SEGS + nj
		const d = i * V_SEGS + nj
		triangles.push([a, b, c], [a, c, d])
	}
}

export { vertices, triangles }
