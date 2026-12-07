// Resolve the artwork URLs with the browser-native URL API instead of bundler-only SVG imports.
// The path is relative to this file, so it works on the Vite dev server, in a Vite build,
// and on GitHub Pages (including repository subpaths such as /repo-name/).
const frontAnatomyArtwork = new URL("./assets/images/anatomy/muscular-system-front.svg", import.meta.url).href;
const backAnatomyArtwork = new URL("./assets/images/anatomy/muscular-system-back.svg", import.meta.url).href;

const mirrorTransform = "translate(320 0) scale(-1 1)";

function bilateralPaths(paths) {
    const sourcePaths = Array.isArray(paths) ? paths : [paths];
    const result = [];

    sourcePaths.forEach(function (path) {
        result.push({ d: path });
        result.push({ d: path, transform: mirrorTransform });
    });

    return result;
}

const anatomyData = {
    front: {
        superficial: [
            {
                id: "anterior-deltoid",
                name: "Anterior deltoid",
                paths: bilateralPaths("M106 98 C98 99 94 104 92 112 C91 121 95 130 103 137 C109 141 115 140 120 136 C124 130 127 122 129 115 C124 106 116 100 106 98 Z"),
                fibers: bilateralPaths(["M99 104 C104 111 110 122 115 133", "M105 101 C111 108 118 117 122 126"]),
                description: "The front portion of the shoulder helps raise the arm forward and contributes to pressing movements.",
                exercises: "Front raise, incline press, or a controlled overhead-press variation."
            },
            {
                id: "pectoralis-major",
                name: "Pectoralis major",
                paths: bilateralPaths("M124 104 C135 100 147 102 157 108 L157 146 C148 151 137 150 127 146 C119 140 117 129 119 119 C120 113 121 108 124 104 Z"),
                fibers: bilateralPaths(["M125 109 C136 116 145 126 154 139", "M126 119 C138 126 146 134 155 145"]),
                description: "The large chest muscle contributes to pushing the upper arm across the front of the body.",
                exercises: "Push-up, chest press, or a light fly movement through a comfortable range."
            },
            {
                id: "biceps-brachii",
                name: "Biceps brachii",
                paths: bilateralPaths("M92 138 C99 137 104 142 108 150 C111 160 110 172 106 183 C103 192 99 201 94 204 C89 207 85 203 86 198 C88 188 91 179 91 169 C91 160 88 151 88 145 C89 141 90 139 92 138 Z"),
                fibers: bilateralPaths(["M94 146 C101 158 101 175 94 194", "M101 149 C105 163 103 178 98 192"]),
                description: "The biceps at the front of the upper arm assist with elbow flexion and forearm rotation.",
                exercises: "Standing curl, hammer curl, or a light band curl."
            },
            {
                id: "forearm-flexors",
                name: "Forearm flexors",
                paths: bilateralPaths("M80 200 C86 198 94 200 99 204 C104 210 106 220 102 231 C99 243 92 256 87 264 C84 269 78 271 75 266 C72 261 77 251 80 242 C84 231 87 220 85 215 C81 226 76 243 71 251 C68 256 63 254 64 249 C67 235 72 218 74 208 C75 204 77 201 80 200 Z"),
                fibers: bilateralPaths(["M80 211 C82 225 77 241 71 250", "M91 210 C93 226 87 246 81 259"]),
                description: "This group helps flex the wrist and close the hand during gripping tasks.",
                exercises: "Light wrist curl, controlled farmer carry, or gentle grip work."
            },
            {
                id: "rectus-abdominis",
                name: "Rectus abdominis",
                paths: bilateralPaths([
                    "M132 148 C139 151 149 151 157 148 L157 168 C150 172 139 172 132 168 C129 162 129 154 132 148 Z",
                    "M132 175 C139 178 149 178 157 175 L157 196 C150 200 139 200 132 196 C129 190 129 181 132 175 Z",
                    "M132 203 C139 206 149 206 157 203 L157 224 C150 229 140 229 133 224 C130 218 130 210 132 203 Z"
                ]),
                fibers: bilateralPaths(["M141 153 C144 158 145 162 145 167", "M141 180 C144 185 145 190 145 195", "M141 208 C144 213 145 218 145 223"]),
                description: "The front abdominal wall helps brace the trunk and control spinal movement.",
                exercises: "Dead bug, curl-up, or plank variation with steady breathing."
            },
            {
                id: "external-obliques",
                name: "External obliques",
                paths: bilateralPaths("M118 146 C124 146 129 150 132 156 C131 170 130 185 130 198 C129 212 124 224 118 235 C112 229 109 220 110 210 L109 178 C108 165 111 154 118 146 Z"),
                fibers: bilateralPaths(["M114 159 C120 165 123 174 126 184", "M113 178 C119 184 122 193 124 203", "M116 198 C121 204 123 212 122 221"]),
                description: "The side abdominal muscles assist with trunk rotation and side-to-side bracing.",
                exercises: "Side plank, controlled band rotation, or a slow cross-body dead bug."
            },
            {
                id: "quadriceps",
                name: "Quadriceps",
                paths: bilateralPaths("M120 293 C128 289 140 289 148 294 C154 300 156 311 154 325 C151 341 149 355 149 369 C150 382 153 390 157 395 C151 400 139 401 128 397 C119 393 114 386 111 376 C109 366 112 353 114 339 C116 324 115 308 120 293 Z"),
                fibers: bilateralPaths(["M120 304 C128 324 130 350 128 382", "M137 300 C140 324 137 352 140 386", "M150 306 C147 330 143 356 150 383"]),
                description: "The front thigh group contributes to knee extension and many standing movements.",
                exercises: "Sit-to-stand, split squat, or a comfortable-range step-up."
            },
            {
                id: "tibialis-anterior",
                name: "Tibialis anterior",
                paths: bilateralPaths("M132 398 C138 398 143 403 145 411 C145 425 140 445 137 463 C136 477 132 487 127 490 C121 492 117 487 119 480 C122 463 126 447 124 432 C123 419 125 405 132 398 Z"),
                fibers: bilateralPaths(["M132 411 C134 429 130 451 127 476", "M139 416 C139 434 134 454 131 477"]),
                description: "This muscle along the shin lifts the front of the foot and helps control ankle movement.",
                exercises: "Seated toe raise, controlled heel walk, or light band dorsiflexion."
            }
        ],
        deep: [
            {
                id: "pectoralis-minor",
                name: "Pectoralis minor",
                paths: bilateralPaths("M131 115 C135 112 140 113 144 116 C148 122 151 131 156 141 C150 138 145 136 140 137 C136 132 132 124 129 119 Z"),
                fibers: bilateralPaths(["M135 119 C140 126 146 132 152 137"]),
                description: "A smaller chest muscle beneath the pectoralis major that influences shoulder-blade position.",
                exercises: "Scapular push-up or gentle shoulder-blade protraction drills."
            },
            {
                id: "serratus-anterior",
                name: "Serratus anterior",
                paths: bilateralPaths("M115 145 C120 148 124 150 128 154 C128 159 123 161 116 158 C119 163 124 165 129 167 C129 172 124 174 116 172 C119 177 124 180 129 182 C128 187 122 188 115 184 C117 191 121 195 127 197 C126 202 121 204 115 200 C111 194 109 181 109 169 C109 158 111 150 115 145 Z"),
                fibers: bilateralPaths(["M113 158 C120 158 125 162 128 167", "M112 174 C119 174 124 178 128 183", "M114 189 C120 188 124 192 127 196"]),
                description: "The serratus lies along the ribs and helps the shoulder blade move smoothly around the rib cage.",
                exercises: "Wall slide, push-up plus, or controlled reach overhead."
            },
            {
                id: "brachialis",
                name: "Brachialis",
                paths: bilateralPaths("M88 164 C94 162 100 165 102 172 C104 181 101 192 97 199 C93 204 88 202 86 198 C89 190 89 181 87 174 C86 169 86 166 88 164 Z"),
                fibers: bilateralPaths(["M90 169 C96 178 95 190 91 198"]),
                description: "A deep elbow flexor beneath the biceps that contributes to bending the arm.",
                exercises: "Neutral-grip curl or slow band curl with the elbow kept close."
            },
            {
                id: "transversus-abdominis",
                name: "Transversus abdominis",
                paths: bilateralPaths("M130 174 C139 179 148 179 157 175 L157 224 C149 229 140 228 131 225 C128 210 127 190 130 174 Z"),
                fibers: bilateralPaths(["M131 183 C138 187 147 188 156 185", "M131 196 C139 200 148 200 156 198", "M132 211 C140 215 148 215 156 212"]),
                description: "A deep abdominal layer that works with other trunk muscles to create a steady brace.",
                exercises: "Supine abdominal brace, dead bug, or bird-dog with an easy breathing rhythm."
            },
            {
                id: "iliopsoas",
                name: "Iliopsoas",
                paths: bilateralPaths("M153 222 C156 219 158 222 157 227 C155 236 153 245 151 252 C149 259 150 264 152 268 C149 270 146 269 144 266 C144 259 147 250 149 242 C151 234 151 227 153 222 Z"),
                fibers: bilateralPaths(["M153 229 C152 240 149 251 148 261", "M156 231 C154 243 151 254 150 263"]),
                description: "The deep hip-flexor group helps bring the thigh toward the trunk.",
                exercises: "Standing march, supine march, or a gentle resisted hip-flexion drill."
            },
            {
                id: "adductors",
                name: "Adductors",
                paths: bilateralPaths("M152 294 C156 296 158 301 158 306 C154 313 149 320 145 329 C141 338 140 347 142 355 C139 361 134 361 131 356 C130 347 132 336 136 325 C140 313 144 302 152 294 Z"),
                fibers: bilateralPaths(["M152 301 C145 317 139 334 136 350", "M157 307 C149 322 144 339 142 355"]),
                description: "The inner-thigh group draws the legs toward the midline and supports hip control.",
                exercises: "Side lunge, short-range lateral squat, or a gentle pillow squeeze."
            },
            {
                id: "vastus-intermedius",
                name: "Vastus intermedius",
                paths: bilateralPaths("M121 300 C128 296 138 298 143 304 C146 319 143 336 141 350 C139 365 142 380 147 391 C141 397 131 397 125 392 C121 379 122 363 120 347 C118 331 117 313 121 300 Z"),
                fibers: bilateralPaths(["M123 308 C128 330 127 357 132 383", "M137 308 C140 331 136 359 140 383"]),
                description: "A deep quadriceps muscle beneath the rectus femoris that contributes to knee extension.",
                exercises: "Sit-to-stand, supported split squat, or a controlled knee-extension movement."
            }
        ]
    },
    back: {
        superficial: [
            {
                id: "trapezius",
                name: "Trapezius",
                paths: bilateralPaths("M150 68 C153 76 157 83 160 89 C157 104 152 120 147 137 C142 152 138 166 137 181 C128 174 119 165 111 154 C105 146 104 135 106 125 C108 112 119 101 133 93 C143 87 149 79 150 68 Z"),
                fibers: bilateralPaths(["M146 83 C139 105 130 125 116 144", "M151 91 C145 112 138 135 133 164"]),
                description: "The trapezius spans the upper and middle back and helps move and steady the shoulder blades.",
                exercises: "Light shrug, band pull-apart, or controlled row with the shoulders relaxed."
            },
            {
                id: "posterior-deltoid",
                name: "Posterior deltoid",
                paths: bilateralPaths("M106 98 C98 99 94 104 92 112 C91 121 95 130 103 137 C109 141 115 140 120 136 C124 130 127 122 129 115 C124 106 116 100 106 98 Z"),
                fibers: bilateralPaths(["M99 105 C106 111 112 121 117 133", "M105 101 C111 109 118 117 122 126"]),
                description: "The rear portion of the shoulder contributes to moving the arm backward and stabilizing the shoulder.",
                exercises: "Band reverse fly, light rear-delt raise, or a controlled row."
            },
            {
                id: "triceps-brachii",
                name: "Triceps brachii",
                paths: bilateralPaths("M92 138 C99 137 105 142 108 150 C111 160 110 172 106 183 C103 194 98 204 93 207 C88 208 84 204 86 198 C89 187 91 178 91 168 C91 158 88 150 88 145 C89 141 90 139 92 138 Z"),
                fibers: bilateralPaths(["M95 147 C101 160 100 178 93 198", "M102 150 C105 165 102 183 98 198"]),
                description: "The triceps at the back of the upper arm help straighten the elbow.",
                exercises: "Close-grip wall push-up, light band press-down, or overhead extension."
            },
            {
                id: "latissimus-dorsi",
                name: "Latissimus dorsi",
                paths: bilateralPaths("M146 127 C151 134 155 141 158 147 L158 241 C150 248 142 258 133 267 C126 271 119 268 116 262 C114 252 119 236 123 220 C127 206 126 190 121 177 C117 165 113 156 116 148 C120 143 129 143 136 139 C141 135 144 131 146 127 Z"),
                fibers: bilateralPaths(["M145 144 C137 163 134 188 136 214", "M151 153 C145 177 143 207 143 238", "M122 156 C130 176 131 196 126 218"]),
                description: "The broad back muscles contribute to pulling the upper arm down and toward the body.",
                exercises: "Band row, assisted pull-down pattern, or a light one-arm row."
            },
            {
                id: "gluteus-maximus",
                name: "Gluteus maximus",
                paths: bilateralPaths("M118 241 C128 235 143 235 157 243 L158 280 C152 292 142 301 130 305 C119 301 112 293 111 282 C110 267 112 251 118 241 Z"),
                fibers: bilateralPaths(["M119 251 C131 258 142 270 151 285", "M118 265 C130 271 140 281 146 294"]),
                description: "The largest gluteal muscle contributes to hip extension and forceful standing movements.",
                exercises: "Glute bridge, sit-to-stand, or a bodyweight hip hinge."
            },
            {
                id: "hamstrings",
                name: "Hamstrings",
                paths: bilateralPaths("M116 299 C125 294 140 295 151 300 C157 305 159 316 157 329 C154 345 151 361 150 376 C149 386 145 393 140 397 C133 394 127 392 121 395 C114 393 111 385 111 375 C112 359 115 343 113 328 C112 316 112 306 116 299 Z"),
                fibers: bilateralPaths(["M119 306 C125 327 125 357 120 383", "M135 304 C140 329 137 361 134 387", "M151 307 C150 330 145 358 143 385"]),
                description: "The back-thigh group contributes to hip extension and bending the knee.",
                exercises: "Bridge walkout, light hip hinge, or a controlled leg curl pattern."
            },
            {
                id: "gastrocnemius",
                name: "Gastrocnemius",
                paths: bilateralPaths("M132 394 C138 392 144 395 148 402 C151 412 148 423 144 433 C142 443 140 454 136 464 C132 469 126 468 124 463 C121 454 122 442 120 431 C118 420 118 411 121 403 C124 398 128 395 132 394 Z"),
                fibers: bilateralPaths(["M130 402 C133 415 132 429 129 445", "M140 402 C142 414 138 429 134 451"]),
                description: "The prominent calf muscle crosses the knee and ankle and contributes to pointing the foot.",
                exercises: "Supported standing calf raise or a gentle step-free calf raise."
            }
        ],
        deep: [
            {
                id: "rhomboids",
                name: "Rhomboids",
                paths: bilateralPaths("M147 108 C151 111 155 115 158 120 L158 164 C152 159 146 152 139 146 C135 140 136 131 140 123 C143 117 145 112 147 108 Z"),
                fibers: bilateralPaths(["M144 121 C149 130 153 141 156 154", "M140 136 C146 142 151 149 156 159"]),
                description: "The rhomboids sit beneath the trapezius and draw the shoulder blades toward the spine.",
                exercises: "Band row, scapular squeeze, or a light reverse fly."
            },
            {
                id: "rotator-cuff",
                name: "Rotator cuff",
                paths: bilateralPaths([
                    "M105 111 C112 105 122 103 133 108 L135 117 C125 119 116 122 107 127 C103 123 103 117 105 111 Z",
                    "M107 129 C115 122 124 119 135 120 L138 142 C129 147 120 152 112 158 C106 151 104 140 107 129 Z",
                    "M111 159 C119 153 127 149 137 145 L140 153 C132 159 125 165 117 170 C113 167 111 163 111 159 Z"
                ]),
                fibers: bilateralPaths(["M109 116 C117 112 124 111 131 112", "M111 137 C120 132 128 129 135 128", "M115 160 C123 155 130 152 137 150"]),
                description: "A group of smaller shoulder muscles that help keep the shoulder joint controlled during arm movement.",
                exercises: "Light external-rotation band work or a gentle side-lying rotation."
            },
            {
                id: "erector-spinae",
                name: "Erector spinae",
                paths: bilateralPaths("M150 137 C154 134 158 138 158 145 L158 271 C155 283 151 289 147 289 C143 284 146 276 148 266 L148 185 C147 165 147 148 150 137 Z"),
                fibers: bilateralPaths(["M151 153 C154 180 152 215 152 257", "M150 177 C154 199 153 230 150 270"]),
                description: "These long back muscles help extend and support the spine during upright movement.",
                exercises: "Bird-dog, hip hinge practice, or a gentle back-extension pattern."
            },
            {
                id: "multifidus",
                name: "Multifidus",
                paths: bilateralPaths([
                    "M151 177 C155 174 158 176 157 181 L152 189 C149 187 149 182 151 177 Z",
                    "M151 190 C155 187 158 189 157 194 L152 202 C149 200 149 195 151 190 Z",
                    "M151 203 C155 200 158 202 157 207 L152 215 C149 213 149 208 151 203 Z",
                    "M151 216 C155 213 158 215 157 220 L152 228 C149 226 149 221 151 216 Z",
                    "M151 229 C155 226 158 228 157 233 L152 241 C149 239 149 234 151 229 Z",
                    "M151 242 C155 239 158 241 157 246 L152 254 C149 252 149 247 151 242 Z",
                    "M151 255 C155 252 158 254 157 259 L152 267 C149 265 149 260 151 255 Z"
                ]),
                fibers: bilateralPaths(["M152 179 L156 182", "M152 192 L156 195", "M152 205 L156 208", "M152 218 L156 221", "M152 231 L156 234", "M152 244 L156 247", "M152 257 L156 260"]),
                description: "Small deep back muscles that contribute to segmental spinal control.",
                exercises: "Bird-dog, quadruped reach, or a slow, controlled trunk-stability drill."
            },
            {
                id: "gluteus-medius",
                name: "Gluteus medius",
                paths: bilateralPaths("M110 242 C120 231 137 231 146 240 C145 251 142 265 139 278 C131 281 119 279 109 271 C105 264 106 251 110 242 Z"),
                fibers: bilateralPaths(["M122 247 C132 251 141 259 148 269", "M121 257 C130 261 138 268 144 276"]),
                description: "The side-hip muscle helps move the leg outward and steady the pelvis during single-leg tasks.",
                exercises: "Side-lying leg raise, supported lateral step, or a light band walk."
            },
            {
                id: "soleus",
                name: "Soleus",
                paths: bilateralPaths("M128 427 C134 423 142 426 145 433 C145 444 139 456 138 468 C137 480 131 488 126 490 C121 490 118 486 120 479 C124 465 123 453 121 444 C120 436 122 430 128 427 Z"),
                fibers: bilateralPaths(["M127 435 C131 447 129 463 125 480", "M137 435 C138 448 134 465 130 482"]),
                description: "A deeper calf muscle that contributes to ankle push-off and steady lower-leg work.",
                exercises: "Seated calf raise or a supported calf raise with the knees slightly bent."
            },
            {
                id: "deep-spinal-stabilizers",
                name: "Deep spinal stabilizers",
                paths: bilateralPaths([
                    "M153 198 C156 196 158 198 157 202 L154 207 C152 205 152 201 153 198 Z",
                    "M153 210 C156 208 158 210 157 214 L154 219 C152 217 152 213 153 210 Z",
                    "M153 222 C156 220 158 222 157 226 L154 231 C152 229 152 225 153 222 Z",
                    "M153 234 C156 232 158 234 157 238 L154 243 C152 241 152 237 153 234 Z",
                    "M153 246 C156 244 158 246 157 250 L154 255 C152 253 152 249 153 246 Z",
                    "M153 258 C156 256 158 258 157 262 L154 267 C152 265 152 261 153 258 Z"
                ]),
                fibers: bilateralPaths(["M154 200 L156 202", "M154 212 L156 214", "M154 224 L156 226", "M154 236 L156 238", "M154 248 L156 250", "M154 260 L156 262"]),
                description: "Small deep muscles around the spine assist with controlled posture and trunk stability.",
                exercises: "Bird-dog, quadruped arm/leg reach, or a gentle brace-and-breathe drill."
            }
        ]
    }
};

const svgNamespace = "http://www.w3.org/2000/svg";

const anatomyArtworkPaths = {
    front: frontAnatomyArtwork,
    back: backAnatomyArtwork
};

function initAnatomyAtlas() {
    const shell = document.querySelector(".anatomy-shell");
    const map = document.getElementById("anatomy-map");
    const hotspots = document.getElementById("anatomy-hotspots");
    const artwork = document.getElementById("anatomy-artwork");
    const artworkImage = document.getElementById("anatomy-artwork-image");
    const list = document.getElementById("anatomy-muscle-list");
    if (!shell || !map || !hotspots || !artwork || !artworkImage || !list) return;

    const viewButtons = shell.querySelectorAll("[data-anatomy-toggle]");
    const layerButtons = shell.querySelectorAll("[data-anatomy-layer]");
    const activeLabel = document.getElementById("anatomy-active-label");
    const title = document.getElementById("muscle-name");
    const description = document.getElementById("muscle-description");
    const exercises = document.getElementById("muscle-exercises");
    const equipment = document.getElementById("muscle-equipment");
    let activeView = "front";
    let activeLayer = "superficial";
    let selectedId = "";
    let muscles = [];
    const routineButton = document.getElementById("routine-generate");
    const routineOutput = document.getElementById("routine-output");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function animate(element, frames, duration = 300) {
        if (!element || reduced.matches || !element.animate) return;
        element.getAnimations().forEach(a => a.cancel());
        element.animate(frames, {duration, easing:"ease-out"});
    }
    routineButton?.addEventListener("click", () => {
        const muscle = muscles.find(item => item.id === selectedId);
        if (!muscle || !routineOutput) return;
        const regular = document.getElementById("routine-level").value === "regular";
        const lines = ["Warm up: 5–10 minutes of easy movement.", "Choose one suitable movement from: " + muscle.exercises, (regular ? "2–3" : "1–2") + " sets of 8–12 comfortable repetitions (or 15–20 seconds for holds), resting 60–90 seconds between sets.", "Cool down gently. Stop if you feel pain, dizziness or unusual breathlessness. Ask a trainer about technique and suitability."];
        const heading = document.createElement("h5"); heading.textContent = muscle.name + " · sample routine";
        const list = document.createElement("ol"); lines.forEach(line => {const li = document.createElement("li"); li.textContent = line; list.append(li);});
        routineOutput.replaceChildren(heading, list);
        animate(routineOutput,[{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}]);
    });

    function svgElement(name, attributes) {
        const element = document.createElementNS(svgNamespace, name);
        Object.keys(attributes).forEach(function (key) {
            element.setAttribute(key, attributes[key]);
        });
        return element;
    }

    function appendPath(parent, pathData, className) {
        const descriptor = typeof pathData === "string" ? { d: pathData } : pathData;
        const attributes = { d: descriptor.d, class: className };
        if (descriptor.transform) attributes.transform = descriptor.transform;
        parent.appendChild(svgElement("path", attributes));
    }

    function clearSelection() {
        selectedId = "";
        if (routineButton) routineButton.disabled = true;
        routineOutput?.replaceChildren();
        activeLabel.textContent = "CHOOSE A MUSCLE GROUP";
        title.textContent = "Select a muscle group";
        description.textContent = "Choose a highlighted area or named muscle to view general movement notes.";
        exercises.textContent = "Examples will appear here.";
        equipment.textContent = "Equipment examples are illustrative only; availability at Crown Gym is unconfirmed.";
    }

    function selectMuscle(id) {
        const muscle = muscles.find(function (item) { return item.id === id; });
        if (!muscle) return;
        selectedId = muscle.id;
        if (routineButton) routineButton.disabled = false;
        routineOutput?.replaceChildren();
        animate(title.parentElement,[{opacity:.55,transform:"translateY(5px)"},{opacity:1,transform:"none"}]);
        activeLabel.textContent = muscle.name.toUpperCase();
        title.textContent = muscle.name;
        description.textContent = muscle.description;
        exercises.textContent = muscle.exercises;
        equipment.textContent = "General examples only: bodyweight, resistance bands, dumbbells, or other suitable equipment. Crown Gym inventory and coaching guidance are unconfirmed.";
        shell.querySelectorAll("[data-muscle]").forEach(function (item) {
            const selected = item.dataset.muscle === selectedId;
            item.classList.toggle("is-selected", selected);
            item.setAttribute("aria-pressed", String(selected));
            if (selected && item.classList.contains("muscle-region")) animate(item,[{opacity:.5},{opacity:1}],240);
        });
    }

    function previewMuscle(id) {
        const muscle = muscles.find(function (item) { return item.id === id; });
        if (muscle) activeLabel.textContent = muscle.name.toUpperCase();
    }

    function restoreActiveLabel() {
        const muscle = muscles.find(function (item) { return item.id === selectedId; });
        activeLabel.textContent = muscle ? muscle.name.toUpperCase() : "CHOOSE A MUSCLE GROUP";
    }

    function render() {
        muscles = anatomyData[activeView][activeLayer];
        hotspots.replaceChildren();
        list.replaceChildren();
        map.dataset.layer = activeLayer;
        artwork.dataset.layer = activeLayer;
        artworkImage.setAttribute("href", anatomyArtworkPaths[activeView]);
        map.setAttribute("aria-label", (activeView === "front" ? "Front" : "Back") + " view, " + activeLayer + " muscle layer");

        muscles.forEach(function (muscle) {
            const region = svgElement("g", {
                class: "muscle-region",
                "data-muscle": muscle.id,
                tabindex: "0",
                role: "button",
                "aria-pressed": "false",
                "aria-label": muscle.name
            });
            muscle.paths.forEach(function (pathData) {
                appendPath(region, pathData, "anatomy-muscle");
            });
            hotspots.appendChild(region);

            const button = document.createElement("button");
            button.type = "button";
            button.className = "anatomy-muscle-button";
            button.dataset.muscle = muscle.id;
            button.setAttribute("aria-pressed", "false");
            button.textContent = muscle.name;
            list.appendChild(button);
        });

        clearSelection();
        animate(document.querySelector(".anatomy-figure-stage"),[{opacity:.25,transform:"translateY(4px) scale(.985)"},{opacity:1,transform:"none"}],320);
    }

    function findMuscle(target) {
        return target instanceof Element ? target.closest("[data-muscle]") : null;
    }

    shell.addEventListener("pointerover", function (event) {
        const region = findMuscle(event.target);
        if (region) previewMuscle(region.dataset.muscle);
    });

    shell.addEventListener("pointerout", function (event) {
        const region = findMuscle(event.target);
        if (region && !region.contains(event.relatedTarget)) restoreActiveLabel();
    });

    shell.addEventListener("focusin", function (event) {
        const region = findMuscle(event.target);
        if (region) previewMuscle(region.dataset.muscle);
    });

    shell.addEventListener("focusout", function (event) {
        const region = findMuscle(event.target);
        if (region && !region.contains(event.relatedTarget)) restoreActiveLabel();
    });

    shell.addEventListener("click", function (event) {
        const region = findMuscle(event.target);
        if (region) selectMuscle(region.dataset.muscle);
    });

    shell.addEventListener("keydown", function (event) {
        const region = findMuscle(event.target);
        if (!region || (event.key !== "Enter" && event.key !== " ")) return;
        event.preventDefault();
        selectMuscle(region.dataset.muscle);
    });

    viewButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            activeView = button.dataset.anatomyToggle;
            viewButtons.forEach(function (item) {
                const active = item === button;
                item.classList.toggle("is-active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            render();
        });
    });

    layerButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            activeLayer = button.dataset.anatomyLayer;
            layerButtons.forEach(function (item) {
                const active = item === button;
                item.classList.toggle("is-active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            render();
        });
    });

    render();
}

document.addEventListener("DOMContentLoaded", initAnatomyAtlas);
