
import * as THREE from "../vendor/three.module.js";

// ============================================
// CYBERSAFE - REALISTIC DARK BLUE EARTH
// ============================================

const container = document.getElementById("cybersafeGlobe");

if (!container) {
    console.error("CyberSafe globe container not found.");
} else {

    // SCENE
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / (container.clientHeight || 430),
        0.1,
        100
    );

    camera.position.set(0, 0, 4.2);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(
        container.clientWidth,
        container.clientHeight || 430
    );

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // EARTH GROUP
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    // LIGHTING
    scene.add(
        new THREE.AmbientLight(0xffffff, 0.7)
    );

    const sunlight = new THREE.DirectionalLight(
        0xffffff,
        1.3
    );

    sunlight.position.set(4, 3, 5);
    scene.add(sunlight);

    const blueLight = new THREE.DirectionalLight(
        0x075bff,
        0.45
    );

    blueLight.position.set(-4, -2, -3);
    scene.add(blueLight);

    // ============================================
    // REALISTIC EARTH TEXTURE WITH DARKER OCEANS
    // ============================================

    const textureLoader = new THREE.TextureLoader();

    textureLoader.load(
        "images/earth.jpg",

        function (texture) {

            const image = texture.image;

            const canvas = document.createElement("canvas");

            canvas.width = image.width;
            canvas.height = image.height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const imageData = ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );

            const pixels = imageData.data;

            // Selectively darken blue ocean pixels
            for (let i = 0; i < pixels.length; i += 4) {

                const r = pixels[i];
                const g = pixels[i + 1];
                const b = pixels[i + 2];

                const isOcean =
                    b > r * 1.12 &&
                    b > g * 1.02 &&
                    b > 55;

                if (isOcean) {

                    pixels[i] = r * 0.55;
                    pixels[i + 1] = g * 0.65;
                    pixels[i + 2] = b * 0.72;
                }
            }

            ctx.putImageData(imageData, 0, 0);

            const darkEarthTexture = new THREE.CanvasTexture(canvas);

            darkEarthTexture.colorSpace = THREE.SRGBColorSpace;

            darkEarthTexture.anisotropy =
                renderer.capabilities.getMaxAnisotropy();

            const earth = new THREE.Mesh(
                new THREE.SphereGeometry(1.35, 96, 96),

                new THREE.MeshPhongMaterial({
                    map: darkEarthTexture,
                    color: 0xffffff,
                    shininess: 25,
                    specular: 0x182b48
                })
            );

            earthGroup.add(earth);

            console.log("Realistic dark-blue Earth loaded.");
        },

        undefined,

        function (error) {
            console.error("Earth texture failed to load:", error);
        }
    );

    // ============================================
    // BLUE ATMOSPHERE
    // ============================================

    const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.43, 64, 64),

        new THREE.MeshBasicMaterial({
            color: 0x087bff,
            transparent: true,
            opacity: 0.17,
            side: THREE.BackSide,
            depthWrite: false
        })
    );

    earthGroup.add(atmosphere);

    // ============================================
    // LATITUDE AND LONGITUDE CONVERSION
    // ============================================

    function positionFromLatLon(lat, lon, radius) {

        const phi = (90 - lat) * Math.PI / 180;
        const theta = (lon + 180) * Math.PI / 180;

        return new THREE.Vector3(
            -radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
        );
    }

    // ILLUSTRATIVE NETWORK LOCATIONS
    const locations = [
        [25, 75],
        [-10, 30],
        [40, -100],
        [5, 110],
        [-30, 135],
        [50, 10]
    ];

    const nodePositions = [];

    // ============================================
    // GLOWING NETWORK NODES
    // ============================================

    locations.forEach(([lat, lon]) => {

        const position = positionFromLatLon(
            lat,
            lon,
            1.375
        );

        nodePositions.push(position);

        const node = new THREE.Mesh(
            new THREE.SphereGeometry(0.027, 16, 16),

            new THREE.MeshBasicMaterial({
                color: 0x00eaff
            })
        );

        node.position.copy(position);
        earthGroup.add(node);

        const glow = new THREE.Mesh(
            new THREE.SphereGeometry(0.06, 16, 16),

            new THREE.MeshBasicMaterial({
                color: 0x00aaff,
                transparent: true,
                opacity: 0.22,
                depthWrite: false
            })
        );

        glow.position.copy(position);
        earthGroup.add(glow);
    });

    // ============================================
    // SPHERICAL NETWORK ARCS
    // ============================================

    const ARC_BASE_RADIUS = 1.39;
    const ARC_HEIGHT = 0.38;

    const arcMaterial = new THREE.MeshBasicMaterial({
        color: 0x00cfff,
        transparent: true,
        opacity: 0.95,
        depthWrite: false
    });

    const arcCurves = [];

    function sphericalArc(start, end) {

        const a = start.clone().normalize();
        const b = end.clone().normalize();

        const dot = THREE.MathUtils.clamp(
            a.dot(b),
            -1,
            1
        );

        const angle = Math.acos(dot);

        const points = [];
        const segments = 100;

        for (let i = 0; i <= segments; i++) {

            const t = i / segments;
            let direction;

            if (angle < 0.0001) {

                direction = a.clone();

            } else if (Math.PI - angle < 0.0001) {

                const axis = new THREE.Vector3(0, 1, 0);

                if (Math.abs(a.dot(axis)) > 0.95) {
                    axis.set(1, 0, 0);
                }

                const perpendicular = new THREE.Vector3()
                    .crossVectors(a, axis)
                    .normalize();

                direction = a.clone()
                    .multiplyScalar(Math.cos(Math.PI * t))
                    .add(
                        perpendicular.multiplyScalar(
                            Math.sin(Math.PI * t)
                        )
                    )
                    .normalize();

            } else {

                const sinAngle = Math.sin(angle);

                direction = a.clone()
                    .multiplyScalar(
                        Math.sin((1 - t) * angle) / sinAngle
                    )
                    .add(
                        b.clone().multiplyScalar(
                            Math.sin(t * angle) / sinAngle
                        )
                    )
                    .normalize();
            }

            // Keep every arc point above the Earth's surface
            const height = ARC_HEIGHT * Math.sin(Math.PI * t);

            const radius = ARC_BASE_RADIUS + height;

            points.push(
                direction.multiplyScalar(radius)
            );
        }

        return new THREE.CatmullRomCurve3(points);
    }

    // CONNECT NETWORK NODES
    for (let i = 0; i < nodePositions.length; i++) {

        const start = nodePositions[i];

        const end = nodePositions[
            (i + 1) % nodePositions.length
        ];

        const curve = sphericalArc(start, end);

        arcCurves.push(curve);

        const arc = new THREE.Mesh(
            new THREE.TubeGeometry(
                curve,
                100,
                0.006,
                8,
                false
            ),

            arcMaterial
        );

        earthGroup.add(arc);
    }

    // ============================================
    // ANIMATED NETWORK PULSES
    // ============================================

    const pulseParticles = [];

    const pulseMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

    arcCurves.forEach((curve) => {

        const pulse = new THREE.Mesh(
            new THREE.SphereGeometry(0.018, 12, 12),
            pulseMaterial
        );

        earthGroup.add(pulse);

        pulseParticles.push({
            mesh: pulse,
            curve: curve,
            progress: Math.random()
        });
    });

    // ============================================
    // RESPONSIVE RESIZE
    // ============================================

    function resizeGlobe() {

        const width = container.clientWidth;
        const height = container.clientHeight || 430;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    }

    window.addEventListener("resize", resizeGlobe);

    // ============================================
    // ANIMATION
    // ============================================

    const clock = new THREE.Clock();

    function animate() {

        requestAnimationFrame(animate);

        const delta = Math.min(clock.getDelta(), 0.05);

        // Slow Earth rotation
        earthGroup.rotation.y += delta * 0.12;

        // Move network pulses
        pulseParticles.forEach((particle) => {

            particle.progress += delta * 0.22;

            if (particle.progress > 1) {
                particle.progress = 0;
            }

            particle.mesh.position.copy(
                particle.curve.getPoint(particle.progress)
            );
        });

        renderer.render(scene, camera);
    }

    animate();
}
