/* ==========================================================================
   Edugram — Educational Curriculum & Social Graph Dataset
   Every post combines a studio visual with interactive concept pins,
   a live simulation lab, a structured formula/notes slide, and an inline quiz.
   ========================================================================== */

window.EDUGRAM_DATA = {
  accounts: [
    {
      id: "alex",
      username: "alex.learns",
      fullName: "Alex Rivera",
      category: "Lifelong Learner • STEM & Architecture",
      bio: "Turning doomscrolling into daily breakthroughs.\nCurrently studying: Optics, Algorithms & Structural History.",
      avatarBg: "linear-gradient(135deg, #2563eb, #06b6d4)",
      initials: "AR",
      streak: 14,
      xp: 1480,
      dailyGoal: 5,
      dailyDone: 3
    },
    {
      id: "maya",
      username: "maya.studio",
      fullName: "Maya Lin-Voss",
      category: "Design & Humanities Track",
      bio: "Color optics, ancient timber craft, and visual history.\nBuilding a pocket museum one carousel at a time.",
      avatarBg: "linear-gradient(135deg, #d97706, #e11d48)",
      initials: "ML",
      streak: 9,
      xp: 960,
      dailyGoal: 5,
      dailyDone: 2
    },
    {
      id: "dev",
      username: "dev.algos",
      fullName: "Devon Park",
      category: "Computer Science Track",
      bio: "Transistors to transformers.\nVisualizing data structures, gates & complexity.",
      avatarBg: "linear-gradient(135deg, #059669, #0284c7)",
      initials: "DP",
      streak: 21,
      xp: 2340,
      dailyGoal: 5,
      dailyDone: 4
    }
  ],

  educators: {
    "optics.lab": {
      username: "optics.lab",
      name: "Dr. Elena Vance",
      verified: true,
      subject: "Physics",
      avatarBg: "linear-gradient(135deg, #0f172a, #0284c7)",
      initials: "OL",
      subtitle: "Followed by prof.chen + 4 more",
      hasStory: true
    },
    "arch.archive": {
      username: "arch.archive",
      name: "Civic & Structural History",
      verified: true,
      subject: "Architecture",
      avatarBg: "linear-gradient(135deg, #78350f, #d97706)",
      initials: "AA",
      subtitle: "Popular in Architecture",
      hasStory: true
    },
    "cell.biophysics": {
      username: "cell.biophysics",
      name: "Dr. Naomi Okafor",
      verified: true,
      subject: "Biology",
      avatarBg: "linear-gradient(135deg, #065f46, #14b8a6)",
      initials: "CB",
      subtitle: "Followed by bio.lab",
      hasStory: true
    },
    "silicon.craft": {
      username: "silicon.craft",
      name: "Prof. Kenji Sato",
      verified: true,
      subject: "Computer Science",
      avatarBg: "linear-gradient(135deg, #1e3a8a, #0ea5e9)",
      initials: "SC",
      subtitle: "Suggested for you",
      hasStory: true
    },
    "deep.cosmos": {
      username: "deep.cosmos",
      name: "Observatory Dispatch",
      verified: true,
      subject: "Astronomy",
      avatarBg: "linear-gradient(135deg, #172554, #c2410c)",
      initials: "DC",
      subtitle: "Popular in Astrophysics",
      hasStory: true
    },
    "math.in.nature": {
      username: "math.in.nature",
      name: "Prof. Clara Euler",
      verified: true,
      subject: "Mathematics",
      avatarBg: "linear-gradient(135deg, #713f12, #ca8a04)",
      initials: "MN",
      subtitle: "Followed by optics.lab",
      hasStory: true
    },
    "atelier.color": {
      username: "atelier.color",
      name: "Musée Color Study",
      verified: true,
      subject: "Art & Design",
      avatarBg: "linear-gradient(135deg, #1d4ed8, #eab308)",
      initials: "AC",
      subtitle: "Suggested for you",
      hasStory: true
    },
    "wood.mechanics": {
      username: "wood.mechanics",
      name: "Kigumi Workshop",
      verified: false,
      subject: "Architecture",
      avatarBg: "linear-gradient(135deg, #7c2d12, #b45309)",
      initials: "WM",
      subtitle: "Popular in Craft",
      hasStory: false
    },
    "pelagic.science": {
      username: "pelagic.science",
      name: "Marine Optics Lab",
      verified: true,
      subject: "Oceanography",
      avatarBg: "linear-gradient(135deg, #0c4a6e, #06b6d4)",
      initials: "PS",
      subtitle: "New micro-course",
      hasStory: true
    }
  },

  stories: [
    {
      id: "st-1",
      author: "optics.lab",
      isQuizRing: true,
      time: "2h",
      bgImage: "./assets/prism_optics.jpg",
      cards: [
        {
          tag: "Daily Physics Bite • 30s",
          headline: "Why does violet bend more than red inside glass?",
          fact: "Every color travels at c in a vacuum, but inside crown glass, shorter wavelengths (violet, ~400 nm) interact more strongly with atomic electrons—slowing down more than red (~700 nm).",
          quiz: {
            question: "Which visible color has the highest refractive index in glass?",
            options: ["Red (700 nm)", "Green (530 nm)", "Violet (400 nm)"],
            correctIndex: 2,
            explanation: "Higher frequency means stronger electron oscillation coupling, so n(violet) > n(red)."
          }
        },
        {
          tag: "Formula Flashcard",
          headline: "Snell's Law in One Line",
          fact: "n₁ · sin(θ₁) = n₂ · sin(θ₂). Because n₂ depends slightly on wavelength λ (Cauchy's equation), a single white beam fans into a full continuous spectrum."
        }
      ]
    },
    {
      id: "st-2",
      author: "arch.archive",
      isQuizRing: false,
      time: "3h",
      bgImage: "./assets/pantheon_rome.jpg",
      cards: [
        {
          tag: "Structural Engineering",
          headline: "2,000 years standing without steel rebar",
          fact: "Roman builders graded the Pantheon's concrete density from heavy basalt at the base to feather-light volcanic pumice around the open 8.7 m oculus.",
          quiz: {
            question: "Why did Roman engineers leave a hole (oculus) at the dome's crown?",
            options: ["Only for rain collection", "Removes peak dead-weight & acts as a compression ring", "To ventilate incense smoke"],
            correctIndex: 1,
            explanation: "The oculus eliminates the heaviest crown load while a thick brick compression ring locks the dome in radial balance."
          }
        }
      ]
    },
    {
      id: "st-3",
      author: "cell.biophysics",
      isQuizRing: true,
      time: "5h",
      bgImage: "./assets/bioluminescent_cell.jpg",
      cards: [
        {
          tag: "Molecular Motors",
          headline: "Your cells run on 9,000 RPM rotary turbines",
          fact: "ATP synthase spins like a microscopic hydroelectric dam. Protons (H⁺) rush down an electrochemical gradient across mitochondrial cristae, mechanically pressing ADP + Pi into ATP.",
          quiz: {
            question: "Roughly how much ATP does your body recycle every single day?",
            options: ["About 50 grams", "About 5 kilograms", "Roughly your entire body weight!"],
            correctIndex: 2,
            explanation: "Each ATP molecule is recycled 500–750 times daily—turning over ~50–75 kg of ATP every 24 hours!"
          }
        }
      ]
    },
    {
      id: "st-4",
      author: "silicon.craft",
      isQuizRing: false,
      time: "6h",
      bgImage: "./assets/silicon_wafer.jpg",
      cards: [
        {
          tag: "Computer Architecture",
          headline: "Adding two bits takes just two gates",
          fact: "An XOR gate computes the Sum bit, and an AND gate computes the Carry bit. Chain 64 of these half/full adders together and your CPU adds 64-bit numbers in under a nanosecond.",
          quiz: {
            question: "In binary, what is 1 + 1 (Carry, Sum)?",
            options: ["Carry 0, Sum 1", "Carry 1, Sum 0", "Carry 1, Sum 1"],
            correctIndex: 1,
            explanation: "1 + 1 = 2, which is written 10₂ in binary: Carry = 1 (AND), Sum = 0 (XOR)."
          }
        }
      ]
    },
    {
      id: "st-5",
      author: "deep.cosmos",
      isQuizRing: false,
      time: "8h",
      bgImage: "./assets/nebula_jwst.jpg",
      cards: [
        {
          tag: "Astrophysics",
          headline: "Infrared light lets telescopes see through dust",
          fact: "Interstellar dust grains are roughly the size of visible-light wavelengths, scattering blue & green light completely. Longer infrared waves glide right past the grains to reveal baby stars."
        }
      ]
    },
    {
      id: "st-6",
      author: "math.in.nature",
      isQuizRing: true,
      time: "10h",
      bgImage: "./assets/nautilus_fibonacci.jpg",
      cards: [
        {
          tag: "Self-Similar Geometry",
          headline: "Logarithmic spirals never change shape as they grow",
          fact: "Every new chamber a nautilus adds is scaled by a constant factor—so the shell enlarges without altering its center of buoyancy or geometry.",
          quiz: {
            question: "In r(θ) = a · e^(bθ), what stays constant at every point along the spiral?",
            options: ["Distance between turns", "Angle between radius and tangent", "Area of each chamber"],
            correctIndex: 1,
            explanation: "That's why it's also called an equiangular spiral—the tangent always meets the radial line at the exact same angle."
          }
        }
      ]
    },
    {
      id: "st-7",
      author: "atelier.color",
      isQuizRing: false,
      time: "12h",
      bgImage: "./assets/impressionist_study.jpg",
      cards: [
        {
          tag: "Perception & Art",
          headline: "Don't mix on the palette—let the retina mix it",
          fact: "Mixing complementary pigments physically turns muddy grey. Placing pure dabs side-by-side keeps luminance high so your cone cells blend them optically from 2 meters away."
        }
      ]
    },
    {
      id: "st-8",
      author: "pelagic.science",
      isQuizRing: false,
      time: "14h",
      bgImage: "./assets/ocean_thermocline.jpg",
      cards: [
        {
          tag: "Ocean Optics",
          headline: "Why deep-sea creatures evolved to be bright red",
          fact: "Water absorbs red wavelengths within the first 10 meters. At 200 meters depth, there is zero red light to reflect—making bright red animals completely invisible black!"
        }
      ]
    }
  ],

  posts: [
    {
      id: "post-1",
      author: "arch.archive",
      location: "Rome, 126 CE • Structural Engineering",
      time: "2h",
      subject: "Architecture",
      image: "./assets/pantheon_rome.jpg",
      aspect: "1/1",
      likes: 6428,
      liked: false,
      saved: true,
      deck: "Architecture",
      title: "Why the Pantheon Dome Still Stands After 1,900 Years",
      conceptTags: [
        { x: 50, y: 31, title: "Oculus (8.7m)", detail: "Open compression ring relieves crown stress" },
        { x: 28, y: 47, title: "Sunken Coffers", detail: "5 rings of 28 coffers cut concrete mass" },
        { x: 74, y: 74, title: "Graded Aggregate", detail: "Heavy travertine base → light pumice top" }
      ],
      lab: {
        type: "pantheon",
        title: "Interactive Dome Sunbeam & Load Lab",
        controls: [
          { id: "sunAngle", label: "Sun Altitude", min: 22, max: 76, value: 48, unit: "°" },
          { id: "showVectors", type: "toggle", label: "Force Vectors", value: true }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #1f1914 0%, #3a2d21 100%)",
        kicker: "Engineering Breakdown • Slide 3/4",
        title: "Three Secrets of Unreinforced Concrete",
        formula: "σ_hoop = (w · R) / (t · (1 + cos φ))",
        points: [
          "Graded aggregate density drops from 2,200 kg/m³ at the foundation to 1,350 kg/m³ volcanic pumice near the oculus.",
          "28 recessed coffer ribs shave thousands of tons of dead load while preserving structural bending stiffness.",
          "The 43.3 m dome spans a perfect sphere—its walls taper from 6.4 m thick at the base to just 1.2 m at the rim."
        ],
        footerLeft: "Pantheon • Unreinforced Record",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "What material did Roman engineers mix near the top of the Pantheon dome to minimize weight?",
        options: [
          "Dense basalt and iron filings",
          "Lightweight volcanic pumice aggregate",
          "Hollow bronze ribs embedded in mortar",
          "Solid marble keystone arches"
        ],
        correctIndex: 1,
        explanation: "Volcanic pumice cut upper-dome density nearly in half, preventing tensile hoop cracks at the crown."
      },
      flashcard: {
        front: "How did the Pantheon's 43.3m unreinforced dome survive 1,900 years without steel?",
        back: "Graded aggregate density (heavy basalt base → lightweight volcanic pumice crown), weight-saving sunken coffers, tapered wall thickness (6.4m → 1.2m), and an open oculus compression ring."
      },
      caption: "Still the world's largest unreinforced concrete dome nearly 2,000 years later. Tap the tag icon on Slide 1 to inspect the load-bearing zones, then swipe to Slide 2 to test how solar altitude sweeps across the coffers. #architecture #engineering #history #physics",
      comments: [
        { user: "optics.lab", text: "Fun crossover: the oculus beam also acted as a giant seasonal sundial marking the equinoxes!", time: "1h" },
        { user: "maya.studio", text: "The graded volcanic pumice detail blew my mind—saved straight to my Architecture deck.", time: "42m" }
      ]
    },
    {
      id: "post-2",
      author: "optics.lab",
      location: "Physics 101 • Wave Optics & Dispersion",
      time: "4h",
      subject: "Physics",
      image: "./assets/prism_optics.jpg",
      aspect: "1/1",
      likes: 4892,
      liked: true,
      saved: true,
      deck: "Physics",
      title: "Snell's Law & Why Glass Splits White Light",
      conceptTags: [
        { x: 24, y: 45, title: "Incident White Beam", detail: "Superposition of 380–700 nm waves" },
        { x: 46, y: 50, title: "Normal Dispersion", detail: "n(λ) = A + B/λ² (Cauchy)" },
        { x: 75, y: 67, title: "Angular Spread Δθ", detail: "Violet refracts ~2° steeper than red" }
      ],
      lab: {
        type: "prism",
        title: "Live Snell's Law Dispersion Lab",
        controls: [
          { id: "angle", label: "Incident Angle", min: 18, max: 68, value: 42, unit: "°" },
          { id: "index", label: "Glass Index n", min: 133, max: 185, value: 155, scale: 0.01 }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #0d1321 0%, #1d2d44 100%)",
        kicker: "Optics Cheat Sheet • Slide 3/4",
        title: "Chromatic Dispersion Demystified",
        formula: "n₁ · sin(θ₁) = n₂(λ) · sin(θ₂)",
        points: [
          "White light isn't 'dyed' by the glass—Newton proved with a second inverted prism that all colors already exist inside white light.",
          "Frequency f never changes at a boundary, so slowing down shrinks wavelength λ = v / f and bends the wavefront.",
          "Flint glass (n ≈ 1.65) spreads rainbows twice as wide as crown glass (n ≈ 1.52) because its dispersion constant B is larger."
        ],
        footerLeft: "Optics • Wave Mechanics",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "When light enters glass from air, which physical quantity remains strictly unchanged?",
        options: [
          "Wave speed (v)",
          "Wavelength (λ)",
          "Frequency (f)",
          "Propagation direction (θ)"
        ],
        correctIndex: 2,
        explanation: "Frequency f is locked to the oscillating source; entering a denser medium reduces both speed v and wavelength λ proportionally."
      },
      flashcard: {
        front: "Why does a glass prism split white light into separate colors?",
        back: "Refractive index n(λ) increases for shorter wavelengths (Cauchy dispersion). By Snell's Law (n₁ sin θ₁ = n₂ sin θ₂), violet slows and bends more than red at both prism faces."
      },
      caption: "Slide 2 lets you actually bend the laser beam and swap between water, crown glass, and dense flint glass. Watch how violet bends fastest every time! #physics #optics #science #stem",
      comments: [
        { user: "dev.algos", text: "Dragging the glass index to 1.85 shows total internal reflection kicking in—so cool.", time: "3h" },
        { user: "atelier.color", text: "This is the exact physics behind prismatic light in 19th-century studio theory!", time: "2h" }
      ]
    },
    {
      id: "post-3",
      author: "cell.biophysics",
      location: "Molecular Biology • Bioenergetics",
      time: "6h",
      subject: "Biology",
      image: "./assets/bioluminescent_cell.jpg",
      aspect: "1/1",
      likes: 8190,
      liked: false,
      saved: false,
      deck: "Biology",
      title: "Inside the Mitochondrion: How Cristae Power Every Heartbeat",
      conceptTags: [
        { x: 35, y: 31, title: "Outer Membrane", detail: "Porin channels admit small metabolites" },
        { x: 54, y: 52, title: "Folded Cristae", detail: "5× surface area for electron transport" },
        { x: 64, y: 70, title: "ATP Matrix", detail: "Synthesizes ~30–32 ATP per glucose" }
      ],
      lab: {
        type: "atp",
        title: "Live ATP Synthase Proton Turbine",
        controls: [
          { id: "gradient", label: "Proton Gradient ΔpH", min: 10, max: 100, value: 68, unit: "%" }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #041d1c 0%, #0d3b38 100%)",
        kicker: "Bioenergetics • Slide 3/4",
        title: "Chemiosmosis: A Cellular Hydroelectric Dam",
        formula: "ADP + Pᵢ + 3H⁺(out) ⟶ ATP + H₂O + 3H⁺(in)",
        points: [
          "Complexes I, III, and IV pump H⁺ protons into the narrow intermembrane space, charging it like a biological battery (~180 mV).",
          "Cristae folds pack thousands of ATP synthase rotary turbines into a tiny micron-scale organelle.",
          "Every full 360° rotation of the F₁ catalytic head stamps out exactly 3 molecules of ATP."
        ],
        footerLeft: "Cellular Biology • Unit 4",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "What directly drives the mechanical spinning of ATP synthase?",
        options: [
          "Direct heat from glucose combustion",
          "Protons (H⁺) flowing down their electrochemical gradient",
          "DNA polymerase unwinding mitochondrial rings",
          "Osmotic water pressure across the cell wall"
        ],
        correctIndex: 1,
        explanation: "Peter Mitchell won the 1978 Nobel Prize for proving chemiosmosis: proton motive force turns the F₀ rotor like water turning a turbine."
      },
      flashcard: {
        front: "What is the role of mitochondrial cristae folds in cellular respiration?",
        back: "They dramatically expand inner membrane surface area to pack more Electron Transport Chains and ATP synthase turbines, maximizing the proton gradient and ATP yield."
      },
      caption: "More than 'the powerhouse of the cell'—those glowing inner cristae are packed with nanometer-wide rotary motors spinning up to 9,000 RPM. Crank the proton gradient on Slide 2 to watch ATP production accelerate! #biology #biochemistry #cellbio #science",
      comments: [
        { user: "alex.learns", text: "Wait, 180 millivolts across a 5-nanometer membrane is a stronger electric field than a lightning bolt?!", time: "5h" },
        { user: "cell.biophysics", text: "@alex.learns Exactly! ~30 million volts per meter across the inner membrane!", time: "4h" }
      ]
    },
    {
      id: "post-4",
      author: "silicon.craft",
      location: "Computer Engineering • Digital Logic",
      time: "9h",
      subject: "Computer Science",
      image: "./assets/silicon_wafer.jpg",
      aspect: "1/1",
      likes: 5340,
      liked: false,
      saved: true,
      deck: "CS & Algos",
      title: "From Sand to Supercomputer: How Two Logic Gates Add Numbers",
      conceptTags: [
        { x: 38, y: 36, title: "Photolithography Die", detail: "Billions of FinFET/GAA transistors" },
        { x: 64, y: 54, title: "ALU Logic Blocks", detail: "Chained XOR + AND adders" },
        { x: 52, y: 78, title: "300mm Silicon Wafer", detail: "99.9999999% pure monocrystal" }
      ],
      lab: {
        type: "adder",
        title: "Interactive Binary Half-Adder Circuit",
        controls: [
          { id: "bitA", type: "toggle", label: "Input A = 1", value: true },
          { id: "bitB", type: "toggle", label: "Input B = 0", value: false }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #0b132b 0%, #1c2541 100%)",
        kicker: "Digital Logic • Slide 3/4",
        title: "Boolean Arithmetic in Silicon",
        formula: "Sum = A ⊕ B   |   Carry = A · B",
        points: [
          "Every chip on a 300 mm wafer is built from microscopic MOSFET switches that simply let current flow (1) or block it (0).",
          "Combining switches forms NAND/NOR universal gates—from which XOR and AND gates emerge.",
          "At 4 GHz clock speed, a single core executes four billion addition steps per second."
        ],
        footerLeft: "Computer Architecture • CS101",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "In a binary half-adder, which logic gate computes the Carry-Out bit?",
        options: [
          "XOR gate",
          "OR gate",
          "AND gate",
          "NOT gate"
        ],
        correctIndex: 2,
        explanation: "A carry only happens when BOTH A=1 and B=1, which is the exact truth table of an AND gate."
      },
      flashcard: {
        front: "Which two logic gates compose a binary Half-Adder and what does each compute?",
        back: "An XOR gate computes the Sum bit (A ⊕ B), and an AND gate computes the Carry bit (A · B)."
      },
      caption: "Every iridescent square on this wafer holds tens of billions of switches—yet the arithmetic at the heart of every GPU starts with just two gates. Flip bits A and B live on Slide 2! #computerscience #hardware #engineering #coding",
      comments: [
        { user: "dev.algos", text: "Best intuitive way to explain Boolean algebra before diving into ripple-carry vs carry-lookahead adders.", time: "7h" }
      ]
    },
    {
      id: "post-5",
      author: "deep.cosmos",
      location: "Carina Nebula • 7,600 Light-Years Away",
      time: "12h",
      subject: "Astronomy",
      image: "./assets/nebula_jwst.jpg",
      aspect: "1/1",
      likes: 11240,
      liked: true,
      saved: false,
      deck: "Astronomy",
      title: "Peering Through Cosmic Dust With Infrared Light",
      conceptTags: [
        { x: 61, y: 21, title: "6-Point Diffraction", detail: "Signature of hexagonal mirror segments" },
        { x: 25, y: 45, title: "Ionization Ridge", detail: "Sculpted by UV wind from massive O-stars" },
        { x: 69, y: 58, title: "Protostar Nursery", detail: "Hidden in visible, bright in 4.4 μm IR" }
      ],
      lab: {
        type: "infrared",
        title: "Visible vs. Infrared Dust Reveal Lab",
        controls: [
          { id: "wavelength", label: "Wavelength λ", min: 45, max: 440, value: 210, scale: 0.01, unit: " μm" }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #090d1f 0%, #2a1810 100%)",
        kicker: "Observational Astronomy • Slide 3/4",
        title: "Why Space Telescopes Go Gold & Cold",
        formula: "I_scattered ∝ λ⁻⁴  (Rayleigh Regime)",
        points: [
          "Because scattering drops sharply as wavelength grows, 4.4 μm mid-infrared photons pass almost unimpeded through opaque dust pillars.",
          "Gold reflects 98% of infrared light—whereas silver and aluminum absorb more of the red/IR band.",
          "Cosmic expansion stretches ancient ultraviolet starlight into infrared (cosmological redshift z > 10)."
        ],
        footerLeft: "Astrophysics • Spectroscopy",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "Why are infrared space telescope mirrors coated in a microscopic layer of gold?",
        options: [
          "Gold resists micrometeorite punctures",
          "Gold has ~98% reflectivity across infrared wavelengths",
          "Gold blocks radio interference from Earth",
          "Gold emits calibration photons at 40 Kelvin"
        ],
        correctIndex: 1,
        explanation: "Gold reflects red and infrared wavelengths dramatically more efficiently than aluminum, maximizing sensitivity to faint distant galaxies."
      },
      flashcard: {
        front: "Why can infrared telescopes see newborn stars hidden inside dense nebulae?",
        back: "Dust grains scatter short visible wavelengths strongly, whereas longer infrared wavelengths pass right around the dust grains with minimal scattering."
      },
      caption: "Those jagged golden cliffs are 7 light-years tall. Drag the wavelength slider on Slide 2 from visible (0.5 μm) into mid-infrared (4.4 μm) to watch hidden protostars emerge behind the dust wall. #astronomy #space #physics #cosmos",
      comments: [
        { user: "optics.lab", text: "Fun detail: those crisp 6-point spikes come straight from Fourier diffraction of hexagonal mirrors!", time: "10h" }
      ]
    },
    {
      id: "post-6",
      author: "math.in.nature",
      location: "Differential Geometry • Equiangular Spirals",
      time: "15h",
      subject: "Mathematics",
      image: "./assets/nautilus_fibonacci.jpg",
      aspect: "1/1",
      likes: 7615,
      liked: false,
      saved: true,
      deck: "Mathematics",
      title: "The Myth & Truth of the Nautilus Logarithmic Spiral",
      conceptTags: [
        { x: 48, y: 49, title: "Origin Apex", detail: "Self-similar growth from embryonic shell" },
        { x: 64, y: 31, title: "Septa Chambers", detail: "Gas-filled buoyancy control walls" },
        { x: 31, y: 66, title: "Growth Ratio ~1.31", detail: "Logarithmic, not strictly φ = 1.618!" }
      ],
      lab: {
        type: "spiral",
        title: "Logarithmic Spiral & Golden Ratio Lab",
        controls: [
          { id: "growth", label: "Growth Factor b", min: 10, max: 36, value: 18, scale: 0.01 },
          { id: "showGolden", type: "toggle", label: "Golden φ Arc", value: true }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #1c1917 0%, #3b2f24 100%)",
        kicker: "Geometry Fact-Check • Slide 3/4",
        title: "Equiangular Growth in Biology",
        formula: "r(θ) = a · e^(b·θ)   |   φ = (1 + √5) / 2",
        points: [
          "Myth check: most real Nautilus pompilius shells grow by ~1.31 per quarter turn—not the exact Golden Ratio φ ≈ 1.618!",
          "What IS mathematically exact is self-similarity: zooming in on a logarithmic spiral produces the exact same curve rotated.",
          "Jacob Bernoulli loved this curve so much he named it Spira Mirabilis ('the marvelous spiral')."
        ],
        footerLeft: "Mathematics • Calculus & Curves",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "What makes a logarithmic spiral ideal for a growing shelled animal like a nautilus?",
        options: [
          "Every new chamber has the exact same volume",
          "It grows larger without changing its overall shape or proportions",
          "It minimizes the amount of calcium carbonate to zero",
          "It stops growing once it reaches 12 chambers"
        ],
        correctIndex: 1,
        explanation: "Because r(θ) = a·e^(bθ) is self-similar under scaling, adding a larger chamber at the opening preserves the animal's exact geometry and balance."
      },
      flashcard: {
        front: "Is a real nautilus shell a Golden Spiral (φ = 1.618)?",
        back: "No—that's a popular myth! It is a true logarithmic (equiangular) spiral r = a·e^(bθ), typically with a growth ratio near 1.31 rather than φ ≈ 1.618."
      },
      caption: "Hot take for math lovers: nautilus shells are genuine logarithmic spirals—just not Golden Ratio spirals! Compare the real nautilus curve against the exact φ curve on Slide 2. #math #geometry #nature #fibonacci",
      comments: [
        { user: "arch.archive", text: "Thank you for busting the 1.618 myth while celebrating how gorgeous equiangular spirals actually are!", time: "11h" }
      ]
    },
    {
      id: "post-7",
      author: "atelier.color",
      location: "Paris, 1874 • Visual Perception & Art",
      time: "18h",
      subject: "Art & Design",
      image: "./assets/impressionist_study.jpg",
      aspect: "1/1",
      likes: 4120,
      liked: false,
      saved: false,
      deck: "Art & Design",
      title: "Why Impressionist Brushstrokes Look Luminous From Across the Room",
      conceptTags: [
        { x: 46, y: 45, title: "Simultaneous Contrast", detail: "Cobalt blue makes adjacent yellow glow" },
        { x: 68, y: 63, title: "Broken Color", detail: "Unmixed pigments preserve reflectance" },
        { x: 26, y: 31, title: "Impasto Texture", detail: "Catches real directional gallery light" }
      ],
      lab: {
        type: "impressionism",
        title: "Optical Mixing Viewing-Distance Lab",
        controls: [
          { id: "distance", label: "Viewing Distance", min: 1, max: 100, value: 18, unit: " dm" }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #172554 0%, #1e3a5f 100%)",
        kicker: "Color Science • Slide 3/4",
        title: "Subtractive Mud vs. Optical Luminance",
        formula: "L_optical = (L₁ + L₂) / 2  >  L_mixed_pigment",
        points: [
          "Physically stirring yellow and blue paint subtracts wavelengths from both pigments, lowering total reflected light.",
          "Chevreul's Law of Simultaneous Contrast (1839) inspired Monet and Seurat to place complementary strokes side-by-side.",
          "Step back and your eye's cone cells spatially average the light—keeping the vibrancy of sunlight alive."
        ],
        footerLeft: "Art History • Optics of Paint",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "Why did Impressionists place pure complementary paint dabs next to each other instead of blending them on the palette?",
        options: [
          "Paint brushes were too stiff in the 1870s",
          "Optical mixing in the eye preserves higher brightness than physical pigment mixing",
          "Oil paint could not physically mix blue and yellow",
          "It made canvases dry ten times faster"
        ],
        correctIndex: 1,
        explanation: "Physical pigment mixing is subtractive and darkens color; optical averaging keeps reflected luminance much higher."
      },
      flashcard: {
        front: "What is 'optical color mixing' in Impressionist & Pointillist painting?",
        back: "Placing pure, unmixed dabs of complementary colors side-by-side so the viewer's retina blends them from a distance—preserving brightness instead of creating dark subtractive mud."
      },
      caption: "Up close it looks like chaotic ribbons of raw cobalt, peach, and cadmium yellow. Slide the viewing distance on Slide 2 from 0.2m to 10m to watch optical mixing transform brushstrokes into shimmering water! #arthistory #colortheory #design #perception",
      comments: [
        { user: "maya.studio", text: "Dragging the distance slider literally recreates stepping back at the Musée d'Orsay!", time: "14h" }
      ]
    },
    {
      id: "post-8",
      author: "wood.mechanics",
      location: "Kyoto Timber Craft • Kigumi Joinery",
      time: "1d",
      subject: "Architecture",
      image: "./assets/japanese_joinery.jpg",
      aspect: "1/1",
      likes: 9280,
      liked: false,
      saved: false,
      deck: "Architecture",
      title: "Kanawa-tsugi: Locking Two Timber Beams With Zero Nails",
      conceptTags: [
        { x: 48, y: 54, title: "Interlocking Tenons", detail: "Resists bending, shear & torsion" },
        { x: 56, y: 63, title: "Wedge Channel", detail: "Driven pin locks axial tension" },
        { x: 26, y: 56, title: "Hinoki Cypress", detail: "Straight grain absorbs seismic sway" }
      ],
      lab: {
        type: "joinery",
        title: "Interactive Kanawa-tsugi Joint Assembly",
        controls: [
          { id: "assemble", label: "Assembly Step", min: 0, max: 100, value: 35, unit: "%" }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #271c15 0%, #443123 100%)",
        kicker: "Materials & Mechanics • Slide 3/4",
        title: "Why Wood Flexes Where Iron Snaps",
        formula: "F_friction = μ · N_wedge",
        points: [
          "Iron nails rust in humid climates and create rigid stress points that split timber during earthquakes.",
          "Kanawa-tsugi ('metal-ring splice') uses mirrored T-mortises locked by a single tapered draw-pin (shachi-sen).",
          "Over centuries, carpenters can knock out the wedge, replace a single weathered beam, and re-lock the temple."
        ],
        footerLeft: "Structural Craft • Timber Engineering",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "What locks a Kanawa-tsugi timber joint tightly against pulling forces without nails?",
        options: [
          "Hide glue heated to 90°C",
          "A tapered hardwood wedge pin driven through the center slot",
          "Hidden bronze screws inside the end grain",
          "Steam-bent bamboo wrapping"
        ],
        correctIndex: 1,
        explanation: "Driving the central tapered pin (shachi-sen) forces both interlocking timber halves tight against each other under compression."
      },
      flashcard: {
        front: "Why does traditional Japanese Kanawa-tsugi joinery outperform nails in seismic zones?",
        back: "Interlocking wooden mortises and a tapered wedge pin allow controlled micro-flexing that dissipates earthquake energy without snapping or rusting—and allows easy beam replacement."
      },
      caption: "Slide 2 lets you assemble a classic Kanawa-tsugi beam splice step by step and drive in the final locking wedge. Pure geometry doing the job of steel bolts. #architecture #engineering #design #woodworking",
      comments: [
        { user: "arch.archive", text: "The seismic energy dissipation of flexible timber joints is studied in modern earthquake engineering!", time: "19h" }
      ]
    },
    {
      id: "post-9",
      author: "pelagic.science",
      location: "Monterey Canyon • Marine Optics",
      time: "1d",
      subject: "Oceanography",
      image: "./assets/ocean_thermocline.jpg",
      aspect: "1/1",
      likes: 6910,
      liked: false,
      saved: false,
      deck: "Oceanography",
      title: "Why the Deep Ocean Erases Red Before Blue",
      conceptTags: [
        { x: 50, y: 15, title: "Epipelagic (0–200m)", detail: "Red vanishes by 10m; photosynthesis zone" },
        { x: 52, y: 45, title: "Mesopelagic Twilight", detail: "Only 470nm blue light penetrates" },
        { x: 50, y: 80, title: "Bioluminescence", detail: "Luciferin chemistry emits blue-cyan signals" }
      ],
      lab: {
        type: "ocean",
        title: "Ocean Depth Light-Attenuation Explorer",
        controls: [
          { id: "depth", label: "Ocean Depth", min: 0, max: 1000, value: 45, unit: " m" }
        ]
      },
      notes: {
        bg: "linear-gradient(150deg, #031527 0%, #083344 100%)",
        kicker: "Marine Physics • Slide 3/4",
        title: "Beer-Lambert Attenuation Underwater",
        formula: "I(z, λ) = I₀ · e^(−k(λ) · z)",
        points: [
          "Water molecules vibrate resonantly with lower-energy red & infrared photons, absorbing 99% of red light above 15 meters.",
          "Blue light (~470 nm) has the smallest absorption coefficient k(λ), surviving down to ~200–300 m in clear open ocean.",
          "Deep-sea jellyfish evolved blue-cyan bioluminescence specifically because blue travels farthest through seawater."
        ],
        footerLeft: "Oceanography • Physical Optics",
        footerRight: "Swipe for Quiz →"
      },
      quiz: {
        question: "Why do most bioluminescent deep-sea organisms emit blue-green light (~470 nm) instead of red?",
        options: [
          "Blue light is colder and saves calories",
          "Blue wavelengths have the lowest absorption in seawater and travel farthest",
          "Red photons cannot exist under high hydrostatic pressure",
          "Only blue light triggers photosynthesis in deep trenches"
        ],
        correctIndex: 1,
        explanation: "Because seawater transmits ~470 nm blue light far better than any other visible color, blue bioluminescence carries the maximum range."
      },
      flashcard: {
        front: "In what order do sunlight colors disappear as you dive deeper in the ocean?",
        back: "Red disappears first (~5–15 m), then Orange (~25 m), Yellow (~45 m), Green (~90 m), and Blue penetrates deepest (~200+ m)."
      },
      caption: "Ever wondered why scuba photos turn eerie teal without a strobe? Dive from 0 m down to 1,000 m on Slide 2 to watch each color of the spectrum extinguish one by one! #oceanography #physics #marinebiology #science",
      comments: [
        { user: "optics.lab", text: "Beer-Lambert law in action! And it also explains why deep-sea crimson shrimp look pitch-black down there.", time: "21h" }
      ]
    }
  ],

  reels: [
    {
      id: "reel-1",
      simType: "doubleSlit",
      author: "optics.lab",
      title: "Quantum Double-Slit Interference in 30 Seconds",
      audio: "Original Lecture • Dr. Elena Vance (Wave Mechanics)",
      likes: 18420,
      comments: 342,
      liked: false,
      saved: false,
      steps: [
        "1. Fire single waves through two narrow slits separated by distance d.",
        "2. Waves spread out from each slit and overlap—crest + crest reinforces, crest + trough cancels.",
        "3. On the detector screen, alternating bright & dark interference fringes appear: d·sin(θ) = m·λ.",
        "4. Even firing ONE electron at a time builds this exact wave pattern—until you measure which slit it used!"
      ]
    },
    {
      id: "reel-2",
      simType: "bigO",
      author: "silicon.craft",
      title: "Big-O Race: Why O(log n) Crushes O(n²)",
      audio: "Original Lecture • Prof. Kenji Sato (Algorithms)",
      likes: 24910,
      comments: 518,
      liked: false,
      saved: true,
      steps: [
        "1. Watch four algorithms scale as input size n grows from 10 to 1,000 items.",
        "2. O(log n) Binary Search cuts the problem in half every step—only 10 steps for 1,000 items!",
        "3. O(n log n) Merge Sort stays sleek and practical even on millions of records.",
        "4. O(n²) Bubble Sort explodes quadratically—1,000 items triggers a million comparisons!"
      ]
    },
    {
      id: "reel-3",
      simType: "fourier",
      author: "math.in.nature",
      title: "Fourier Epicycles: Drawing Any Wave With Spinning Circles",
      audio: "Original Lecture • Prof. Clara Euler (Harmonic Analysis)",
      likes: 15840,
      comments: 289,
      liked: false,
      saved: false,
      steps: [
        "1. Joseph Fourier proved ANY periodic signal can be decomposed into pure sine waves.",
        "2. Stack spinning circles at odd harmonics (1f, 3f, 5f, 7f) with shrinking radii 1/k.",
        "3. Trace the tip of the outermost vector: smooth circular motion magically carves sharp square edges!",
        "4. This exact math powers MP3 compression, JPEG images, MRI scans, and Wi-Fi signals."
      ]
    },
    {
      id: "reel-4",
      simType: "immune",
      author: "cell.biophysics",
      title: "How Memory B-Cells Lock Onto Pathogens",
      audio: "Original Lecture • Dr. Naomi Okafor (Immunology)",
      likes: 13250,
      comments: 194,
      liked: false,
      saved: false,
      steps: [
        "1. Antigens enter the bloodstream carrying distinct surface proteins.",
        "2. Among millions of B-cells, only the ones whose Y-shaped receptors match bind tightly.",
        "3. Clonal expansion produces armies of neutralizing antibodies—and long-lived Memory B-cells.",
        "4. Upon re-exposure, memory cells respond 10× faster and stronger, neutralizing threats before symptoms start."
      ]
    },
    {
      id: "reel-5",
      simType: "compound",
      author: "arch.archive",
      title: "The Rule of 72 & Exponential Compounding",
      audio: "Original Lecture • Applied Math & Economics",
      likes: 19630,
      comments: 412,
      liked: false,
      saved: false,
      steps: [
        "1. Linear growth adds a fixed amount each period; exponential growth multiplies your whole base.",
        "2. Mental shortcut: divide 72 by the annual percentage rate r to estimate doubling time.",
        "3. At 8% annual return, your value doubles every 9 years: 1× → 2× → 4× → 8× → 16×.",
        "4. Most of the dramatic upward bend happens in the final third—time beats timing!"
      ]
    }
  ],

  dmThreads: [
    {
      id: "dm-1",
      user: "optics.lab",
      role: "Physics AI Tutor",
      online: true,
      unread: true,
      time: "12m",
      prompts: ["Explain Snell's Law simply", "Quiz me on dispersion", "Why is the sky blue?"],
      messages: [
        { from: "them", text: "Hey Alex! Saw you aced the Prism Optics carousel. Want a quick intuition check on total internal reflection?", time: "12m" }
      ]
    },
    {
      id: "dm-2",
      user: "silicon.craft",
      role: "CS & Algorithms Study Room",
      online: true,
      unread: false,
      time: "1h",
      prompts: ["Explain Big-O vs Big-Omega", "How does a full-adder work?", "Give me a binary puzzle"],
      messages: [
        { from: "them", text: "Welcome to CS101 Study Room! Ask anything about transistors, binary logic, or sorting algorithms.", time: "2h" },
        { from: "me", text: "Just tried the Half-Adder lab—how do we chain them into a Full-Adder?", time: "1h" },
        { from: "them", text: "Great question! A Full-Adder connects TWO half-adders plus an OR gate so it can accept a Carry-In bit from the previous column.", time: "1h" }
      ]
    },
    {
      id: "dm-3",
      user: "cell.biophysics",
      role: "Bioenergetics Lab Group",
      online: true,
      unread: false,
      time: "4h",
      prompts: ["Explain chemiosmosis", "How many ATP per glucose?", "Compare mitosis & meiosis"],
      messages: [
        { from: "them", text: "Drop any biochemistry questions here before Friday's metabolic pathways quiz!", time: "4h" }
      ]
    },
    {
      id: "dm-4",
      user: "arch.archive",
      role: "Architecture & History Circle",
      online: false,
      unread: false,
      time: "1d",
      prompts: ["How did Roman concrete self-heal?", "Explain Gothic flying buttresses", "Why do domes crack?"],
      messages: [
        { from: "them", text: "Next week's visual series: Hagia Sophia's pendentives vs. Brunelleschi's double-shell dome in Florence.", time: "1d" }
      ]
    }
  ],

  notifications: [
    { group: "Today", user: "optics.lab", text: "replied to your comment: \"~30 million volts per meter across the inner membrane!\"", time: "18m", thumb: "./assets/bioluminescent_cell.jpg", type: "comment" },
    { group: "Today", user: "cell.biophysics", text: "liked your study note on ATP Synthase turbines.", time: "1h", thumb: "./assets/bioluminescent_cell.jpg", type: "like" },
    { group: "Today", user: "arch.archive", text: "You hit a 14-day learning streak! Keep it going with 2 more lessons today.", time: "3h", thumb: "./assets/pantheon_rome.jpg", type: "streak" },
    { group: "This Week", user: "silicon.craft", text: "started following you.", time: "2d", followBack: true, type: "follow" },
    { group: "This Week", user: "math.in.nature", text: "posted a new interactive spiral lab in Mathematics.", time: "3d", thumb: "./assets/nautilus_fibonacci.jpg", type: "post" },
    { group: "Earlier", user: "atelier.color", text: "awarded you the 'Color Optics Explorer' badge (+50 XP).", time: "5d", thumb: "./assets/impressionist_study.jpg", type: "badge" }
  ],

  highlights: [
    { id: "hl-phys", label: "Physics", color: "linear-gradient(135deg, #0284c7, #38bdf8)", icon: "⚛", storyId: "st-1" },
    { id: "hl-arch", label: "Architecture", color: "linear-gradient(135deg, #b45309, #f59e0b)", icon: "🏛", storyId: "st-2" },
    { id: "hl-bio", label: "Bio Lab", color: "linear-gradient(135deg, #059669, #14b8a6)", icon: "🧬", storyId: "st-3" },
    { id: "hl-cs", label: "CS & Algos", color: "linear-gradient(135deg, #1d4ed8, #06b6d4)", icon: "⚡", storyId: "st-4" },
    { id: "hl-math", label: "Math", color: "linear-gradient(135deg, #a16207, #eab308)", icon: "φ", storyId: "st-6" }
  ],

  topics: ["All", "Physics", "Architecture", "Biology", "Computer Science", "Astronomy", "Mathematics", "Art & Design", "Oceanography"]
};
