/*
 * Project content for the portfolio.
 *
 * PROJECTS  — finished work. Each one gets a card on the home page and a
 *             case-study page at project.html?p=<slug>.
 * UPCOMING  — work that's still in progress. Shown in the "In the studio"
 *             section with a phase tracker. When a project is finished, move
 *             it into PROJECTS (add images + boards) and delete it here.
 *
 * `boards` are page numbers from the PDF portfolio, rendered to
 * assets/boards/board-NN.webp.
 */
window.PORTFOLIO = {
  phases: ['Programming', 'Schematic Design', 'Design Development', 'Rendering'],

  projects: [
    {
      slug: 'kenko',
      title: 'Kenko',
      subtitle: 'ケンコー',
      kind: 'Commercial wellness center',
      course: 'ID 344 · Interior Design III: Commercial I',
      year: 'Spring 2026',
      software: ['AutoCAD', 'SketchUp', 'Enscape', 'Canva'],
      facts: [
        ['Size', '5,000 sq ft'],
        ['Site', '2508½ Hillsborough St, Raleigh, NC']
      ],
      cover: 'assets/kenko/reception-1.webp',
      coverAlt: 'Kenko reception with a curved wood-slat desk, a guest in a wheelchair at the lowered counter',
      summary: 'A biophilic wellness center on Raleigh’s Hillsborough Street, inspired by the traditional Japanese teahouse.',
      description: [
        'Situated along Raleigh’s high-density Hillsborough Street corridor, directly adjacent to Target, Kenko (ケンコー) is a 5,000 sq ft commercial wellness center. Grounded in biophilic principles and organic geometry, the space balances crisp, contemporary architectural forms with warm natural wood finishes, soft curvilinear millwork, and layered ambient lighting.',
        'The layout flows across dedicated zones — a welcoming reception desk, an integrated retail display, a community tea bar, a private pilates studio, and full locker and restroom facilities.'
      ],
      concept: 'Kenko integrates daylight, natural materials, and Japanese design principles — with the traditional teahouse as its primary inspiration — to cultivate a serene, cohesive environment that fosters emotional and physical balance. Light and dark green tile, light wood against darker finishes, woven wallcoverings, and custom built-in casework introduce depth, contrast, and a refined sense of craftsmanship.',
      drivers: [
        ['Natural daylight', 'Maximizes daylight to reduce stress, elevate mood, and boost productivity.'],
        ['Circadian lighting', 'Mimics natural light cycles to align biological rhythms and support focus.'],
        ['Color psychology', 'Pairs calming cool tones with targeted warm accents to balance relaxation and energy.'],
        ['Biophilic integration', 'Natural woods and greenery strengthen well-being and connection to nature.']
      ],
      process: [
        ['Programming', 'Studied the site on Raleigh’s high-density Hillsborough Street corridor and documented the existing floor plan. The 5,000 sq ft excludes the existing stair and elevator shaft.', [['assets/kenko/site-location.webp', 'Site location — 2508½ Hillsborough St, Raleigh'], ['assets/kenko/original-floorplan.webp', 'Original floor plan']]],
        ['Schematic Design', 'Block-diagram iterations refined functional zoning, room adjacencies, and circulation. The final footprint splits active and quiet zones: reception, retail, and tea bar face Hillsborough Street, while studios and amenities transition toward the quiet rear alley. Sections keep the original 14′-0″ floor-to-deck clearance, with dropped ceilings in select zones for human scale and acoustic comfort.', [['assets/kenko/block-diagram-1.webp', 'Block diagram — multiple iterations'], ['assets/kenko/block-diagram-2.webp', 'Block diagram — multiple iterations'], ['assets/kenko/new-floorplan.webp', 'New floor plan (excluding elevator shaft & stairs)'], ['assets/kenko/rendered-floorplan.webp', 'Rendered floor plan'], ['assets/kenko/section-front.webp', 'Front section'], ['assets/kenko/section-back.webp', 'Back section']]],
        ['Design Development', 'Custom millwork for the reception desk and tea bar counter uses dual counter heights, durable surfaces, and integrated storage to meet ADA standards without sacrificing style. A lighting plan sets the overall intent and ambiance.', [
          { row: [['assets/kenko/teabar-sketches.webp', 'Tea bar — millwork sketches'], ['assets/kenko/millwork-teabar.webp', 'Custom tea bar counter — front & back']],
            finishes: [['Ashbee Oak', 'assets/kenko/dd/ashbee-oak.webp'], ['Kabina Apple Green', 'assets/kenko/dd/kabina-apple-green.webp'], ['Corian Stonique', 'assets/kenko/dd/corian-stonique.webp']] },
          { row: [['assets/kenko/dd/reception-sketch.webp', 'Reception desk — sketch options'], ['assets/kenko/millwork-reception.webp', 'Custom reception desk — front & back']],
            finishes: [['Walnut', 'assets/kenko/dd/walnut.webp'], ['Corian Stonique', 'assets/kenko/dd/corian-stonique.webp']] },
          ['assets/kenko/dd/lighting-plan.webp', 'Lighting plan']]]
      ],
      finishesImage: 'assets/kenko/finishes.png',
      materials: [{ name: 'Finishes' }],
      gallery: [
        { src: 'assets/kenko/teabar-platform.webp', caption: 'Tea bar — platform seating view. Inspired by traditional Japanese teahouses, warm wood, green tile accents, and soft pendant light create a place to gather and relax.', wide: true },
        { src: 'assets/kenko/teabar-1.webp', caption: 'Tea bar' },
        { src: 'assets/kenko/teabar-2.webp', caption: 'Tea bar seating' },
        { src: 'assets/kenko/reception-1.webp', caption: 'Reception — a curved desk with vertical wood slats and soft under-counter lighting. Dual-height counters ensure full ADA accessibility.', wide: true },
        { src: 'assets/kenko/reception-2.webp', caption: 'Reception — approach from the entry', wide: true },
        { src: 'assets/kenko/retail.webp', caption: 'Retail display', wide: true },
        { src: 'assets/kenko/retail-2.webp', caption: 'Retail' },
        { src: 'assets/kenko/retail-3.webp', caption: 'Retail — checkout counter' },
        { src: 'assets/kenko/fitting-room.webp', caption: 'Fitting rooms', wide: true },
        { src: 'assets/kenko/pilates-1.webp', caption: 'Private pilates studio', wide: true },
        { src: 'assets/kenko/pilates-2.webp', caption: 'Pilates studio — reformer layout', wide: true },
        { src: 'assets/kenko/locker-1.webp', caption: 'Locker room' },
        { src: 'assets/kenko/locker-2.webp', caption: 'Locker room — bench and storage' },
        { src: 'assets/kenko/restroom.webp', caption: 'Restroom — fluted wall tile, rich earth tones, and vessel-sink vanities under soft, indirect light.', wide: true }
      ],
      boards: [5, 6, 7, 8, 9, 10]
    },
    {
      slug: 'cad-lab',
      title: 'Meredith CAD Lab',
      kind: 'Higher-ed computer lab',
      course: 'ID 342 · Special Problems in CADD',
      year: 'Fall 2025',
      software: ['Revit', 'Enscape', 'Canva'],
      facts: [['Team', 'with Hailey Martin'], ['My role', 'Layout design & 3D development']],
      cover: 'assets/cadlab/presentation-zone.webp',
      coverAlt: 'Redesigned CAD lab with rows of desks facing a raspberry accent wall and projection screen',
      summary: 'Turning an outdated computer lab into a flexible, collaborative studio for Meredith Makeover.',
      description: [
        'As part of Meredith Makeover, the CAD Lab redesign transforms an outdated higher-education computer lab into a flexible, user-centered studio. In this collaborative project I was responsible for the new layout design and 3D software development.',
        'The project replaces rigid lab constraints with an adaptable environment engineered for peer collaboration, spatial efficiency, and long-term student wellness.'
      ],
      drivers: [
        ['Circulation & power', '4-student collaborative pods aligned to interior power walls, removing bottlenecks without electrical rewiring.'],
        ['Ergonomics & comfort', 'Height-adjustable desks and mounted monitor arms relieve physical strain and encourage face-to-face teamwork.'],
        ['Acoustics & ESD safety', 'Static-control SDT tile flooring and acoustic ceiling panels protect hardware and balance room sound.']
      ],
      process: [
        ['Programming', 'Documented the existing floor plan and how students actually used the room.', [['assets/cadlab/existing-floorplan.webp', 'Original floor plan']]],
        ['Schematic Design', 'A proposed floor plan with north, south, east, and west elevations organizing desks into collaborative pods.', [['assets/cadlab/proposed-floorplan.webp', 'Proposed floor plan'], ['assets/cadlab/north-elevation.webp', 'North elevation'], ['assets/cadlab/south-elevation.webp', 'South elevation'], ['assets/cadlab/east-elevation.webp', 'East elevation'], ['assets/cadlab/west-elevation.webp', 'West elevation']]],
        ['Design Development', 'A palette of accent wall paint, floor tile, and a raspberry furniture color, with professor, student, and overflow desks, swivel chairs, CPU towers, and mounted screens.', [['assets/cadlab/palette.webp', 'Color palette'], ['assets/cadlab/furniture.webp', 'Furniture selections']]]
      ],
      gallery: [
        { src: 'assets/cadlab/presentation-zone.webp', caption: 'Instructor & presentation zone — a focal wall with integrated AV projection, brand-aligned accent finishes, and clear sightlines from every workstation.', wide: true },
        { src: 'assets/cadlab/workstation-pods.webp', caption: 'Collaborative workstation pods — 4-student clusters aligned with natural light and wall-integrated power.' },
        { src: 'assets/cadlab/overflow-lab.webp', caption: 'Overflow lab — an adjoining room with flexible seating for focused work and extra capacity.' }
      ],
      link: { href: 'https://www.canva.com/design/DAG3wN_GKiw/ILC7aJ-KUs14w9XyVq1EaQ/view', label: 'View the full presentation' },
      boards: [11, 12]
    },
    {
      slug: 'commercial-mural',
      title: 'Commercial Mural',
      kind: 'Exterior environmental graphic',
      course: 'MM Interior Design Group · Internship',
      year: 'Summer 2026',
      software: ['Hand sketching', 'SketchUp'],
      facts: [['Scale', '80,000 sq ft warehouse'], ['Designed', 'Summer 2025 internship'], ['Installed', 'Summer 2026']],
      cover: 'assets/img/mural-install.webp',
      coverAlt: 'A large navy letter-form mural installed on a white warehouse façade',
      summary: 'Mural concepts for an 80,000 sq ft warehouse — sketched, modeled, and installed.',
      description: [
        'Developed conceptual exterior mural options for an 80,000 sq ft commercial warehouse to strengthen the building’s presence and reflect the company’s brand identity.',
        'An on-site spatial analysis evaluated scale, viewing angles, and architectural context, translating brand values into large-scale environmental graphics through hand sketching and 3D visualization.'
      ],
      process: [
        ['Schematic Design', 'Conceptual hand sketches explored composition, scale, and brand-aligned graphic forms to test visual rhythm across the façade.', [['assets/mural/sketches-1.webp', 'Conceptual hand sketches'], ['assets/mural/sketches-2.webp', 'Conceptual hand sketches']]],
        ['Design Development', 'Schematic concepts moved into SketchUp to check true scale, proportion, and impact on the building envelope.', [['assets/mural/design-development.webp', 'Option 1: single “A” mural · Option 2: single “A” mural with black outline']]],
        ['Implementation', 'The final mural was installed on the building in Summer 2026 — the concept brought to life at full architectural scale.', [['assets/mural/implementation.webp', 'Installed on the warehouse façade']]]
      ],
      gallery: [
        { src: 'assets/img/mural-install.webp', caption: 'Final installation on the warehouse façade.', tall: true }
      ],
      boards: [13]
    },
    {
      slug: 'zanzibar',
      title: 'Zanzibar',
      kind: 'Retail showroom vignette',
      course: 'Furnitureland South · Visual Merchandising & Design Internship',
      year: 'Summer 2025',
      software: ['AutoCAD', 'SketchUp', 'Canva'],
      facts: [['Collection', 'Lexington — Zanzibar']],
      cover: 'assets/img/zanzibar-render.webp',
      coverAlt: 'SketchUp render of a showroom vignette with a curved sofa, console, and brass wall discs',
      summary: 'A showroom for Lexington’s Zanzibar collection, from floor plan to accessory budget.',
      description: [
        'Designed a custom retail environment for Furnitureland South showcasing Lexington’s Zanzibar collection, guiding the project from initial programming through final design.',
        'Drafted furniture layouts in AutoCAD, generated 3D visualizations in SketchUp, and wrote a client proposal covering paint schemes, accessory styling, and cost estimates to secure approval.'
      ],
      process: [
        ['Programming', 'Evaluated spatial boundaries, sightlines, and display capacity for the floor directly behind the main reception desk.', [['assets/process/zanz-program.webp', 'Existing floor plan and fabric swatches']]],
        ['Schematic Design', 'AutoCAD layouts established flow, furniture placement, and visual hierarchy. Sherwin-Williams Pure White (SW 7005), Snowbound (SW 7004), and Sealskin (SW 7675) complement the furniture finishes.', [['assets/process/zanz-layouts.webp', 'Schematic AutoCAD layouts'], ['assets/process/zanz-paint.webp', 'Sherwin-Williams paint selections']]],
        ['Design Development', 'SketchUp models tested alternative merchandising strategies within existing constraints, and itemized accessory boards laid out vendors, pricing, and a full budget breakdown.', [['assets/process/zanz-accessories.webp', 'Accessory boards and cost breakdown']]]
      ],
      gallery: [
        { src: 'assets/img/zanzibar-render.webp', caption: 'Living vignette — the Zanzibar collection re-envisioned for the reception showroom.', wide: true },
        { src: 'assets/img/zanzibar-render-2.webp', caption: 'Dining vignette' },
        { src: 'assets/img/zanzibar-render-3.webp', caption: 'Bedroom and entry vignette' }
      ],
      boards: [14, 15, 16]
    },
    {
      slug: 'sears-modern-home',
      title: 'Sears Modern Home',
      kind: 'Historic residential revitalization',
      course: 'ID 244 · Interior Design II',
      year: 'Fall 2024',
      software: ['Hand sketching', 'SketchUp', 'Wecora', 'Canva', 'Foam-board model'],
      facts: [['House', 'Solace Model No. 3218']],
      cover: 'assets/img/sears-dining.webp',
      coverAlt: 'SketchUp perspective of a dining room with wainscoting, floral wallcovering, and carved wood chairs',
      summary: 'Bringing an early-20th-century kit home into contemporary life without losing its character.',
      description: [
        'This project focuses on the historic preservation and spatial revitalization of the Sears Modern Home Solace Model No. 3218, translating an early-20th-century kit home into a functional, contemporary residential layout.',
        'The concept was developed through hand sketching, physical foam-board scale models, SketchUp modeling, Wecora material boards, and Canva.'
      ],
      process: [
        ['Programming', 'Studied the original first- and second-floor plans and mapped primary and secondary adjacencies with matrices and bubble diagrams.', [['assets/process/sears-house.webp', 'Solace Model No. 3218'], ['assets/process/sears-original.webp', 'Original floor plans'], ['assets/process/sears-adjacency.webp', 'Adjacency matrices and bubble diagrams']]],
        ['Schematic Design', 'Reworked floor plans for both levels, plus a stair section and perspective, tested in a foam-board model.', [['assets/process/sears-plans.webp', 'First and second floor plans, stair section and perspective'], ['assets/process/sears-models.webp', 'Foam-board scale model']]],
        ['Design Development', 'Detailed 3D elevations of the dining room with custom millwork, architectural moulding, period-inspired wallcoverings, and layered drapery.', [['assets/process/sears-elevations.webp', 'Dining room elevations']]]
      ],
      gallery: [
        { src: 'assets/img/sears-dining.webp', caption: 'Dining room perspective — custom wainscoting, period wallcovering, and layered drapery.', wide: true },
        { src: 'assets/img/sears-elevation.webp', caption: 'Dining room elevation', wide: true }
      ],
      boards: [17, 18, 19]
    },
    {
      slug: 'duplex-residence',
      title: 'Duplex Residence',
      kind: 'Residential duplex',
      course: 'ID 244 · Interior Design II',
      year: 'Spring 2024',
      software: ['SketchUp'],
      facts: [['Homes', 'Nguyen and Moon']],
      cover: 'assets/duplex/ensuite-perspective.png?v=2',
      coverAlt: 'Perspective of the Nguyen ensuite, with a textured light wall above a dark wainscot, a wall-mounted grab bar, and a shower with a bench seat',
      summary: 'Two homes in one duplex, planned for low vision, aging in place, and the family next door.',
      description: [
        'This is a speculative duplex for two households in the same family. One side is for Allen and Vivian Nguyen, who are settling into a house that has to stay comfortable as they age, and safe for Vivian, who is visually impaired. The other is for their daughter Lucina Moon, her husband Sebastian, and their son Leo.',
        'The work starts with the original plans and an adjacency study, then tests a new room mix with block diagrams and a dimensioned stair. Each home gets a final plan and a finish plan. The Nguyen side is carried further, into specifications and an ensuite designed for contrast, reach, and a clear path through the room.'
      ],
      concept: 'Two homes, one duplex, planned around the people who will live there. The Nguyen residence supports low vision and aging in place with tactile surfaces, stronger contrast, layered light, and room to move. Next door, the Moon residence makes space for cooking, design work, and a quieter room Leo can count on. Universal design is what the two homes share: kitchens you can work in, circulation that stays clear, and rooms that can change as the family does.',
      clients: [
        ['Allen Nguyen', 'A retired chemistry professor and a grandfather who gardens and is learning new languages. He wants a calm house, with rooms that match a quieter pace.'],
        ['Vivian Nguyen', 'A retired restaurant owner who still loves to cook, and who is visually impaired. Her kitchen and bath follow ADA and universal-design standards, with clear contrast, reachable storage, and space to move, so she can keep cooking.'],
        ['Lucina Moon', 'Allen and Vivian’s daughter, and a restaurant owner who crochets, reads, and cooks. She wants that same calm, and a kitchen she can work in for a long stretch without strain.'],
        ['Sebastian Moon', 'Lucina’s husband, a freelance graphic designer and architect who builds models, draws, and collects figures. He needs a home office and storage that can hold a project without taking over the house.'],
        ['Leo Moon', 'Lucina and Sebastian’s son. He is autistic, and he reads about whales and penguins. His room is a quiet, predictable place for those interests.']
      ],
      process: [
        ['Programming', 'Started from the existing duplex, a mirrored pair of homes, and mapped which rooms need to touch and which should stay apart.', [
          { src: 'assets/duplex/original-first.png', caption: 'First floor. Two mirrored homes share a party wall, with family rooms, kitchens, and garages.', pair: true },
          { src: 'assets/duplex/original-second.png', caption: 'Second floor. Bedrooms, baths, and lofts sit above, still mirrored across the party wall.', pair: true },
          { src: 'assets/duplex/adjacency-first.png', caption: 'First-floor adjacencies. Filled dots are primary relationships, open dots are secondary, and lines mark rooms that should not share a wall.', pair: true },
          { src: 'assets/duplex/adjacency-second.png', caption: 'Second-floor adjacencies. Suites stay with their baths, and the bedrooms stay off the stair.', pair: true }
        ]],
        ['Schematic Design', 'Block diagrams test a new room mix on the same shell, and a stair section checks rise, run, and headroom before the plans are final.', [
          { src: 'assets/duplex/block-first.png', caption: 'First-floor block diagram. The shell stays, and each side keeps a family room, kitchen, and garage.', pair: true },
          { src: 'assets/duplex/block-second.png', caption: 'Second-floor block diagram. The Moon side trades a guest room for a child’s room and gives Sebastian a home office.', pair: true },
          { src: 'assets/duplex/stairs.png', caption: 'Stair section, with rise, run, and headroom dimensioned so the upper floor can take a stair lift later.', wide: true }
        ]],
        ['Design Development', 'Each side gets a dimensioned plan and a finish plan. Hardwood marks the rooms where the family gathers and cooks, carpet marks the private rooms, and the garage and carport stay concrete. The Nguyen ensuite is then specified for low vision and aging in place.', [
          { src: 'assets/duplex/nguyen-first.png', caption: 'Nguyen first floor, dimensioned. Suite 1, the family room, and the kitchen lead the plan.', pair: true },
          { src: 'assets/duplex/nguyen-second.png', caption: 'Nguyen second floor, dimensioned. A guest bedroom, loft, and home office share the upper level.', pair: true },
          { src: 'assets/duplex/nguyen-first-finish.png', caption: 'Nguyen first-floor finishes. Hardwood in the family room, dining, and kitchen. Carpet in the suite. Concrete in the garage and carport.', pair: true, color: true },
          { src: 'assets/duplex/nguyen-second-finish.png', caption: 'Nguyen second-floor finishes. Carpet in the guest bedroom, loft, and home office, with hardwood in the laundry.', pair: true, color: true },
          { src: 'assets/duplex/moon-first.png', caption: 'Moon first floor, dimensioned. The plan mirrors the Nguyen shell, with the garage, family room, and suite.', pair: true },
          { src: 'assets/duplex/moon-second.png', caption: 'Moon second floor, dimensioned. A child’s room, loft, and home office take the place of the guest suite.', pair: true },
          { src: 'assets/duplex/moon-first-finish.png', caption: 'Moon first-floor finishes, using the same hardwood, carpet, and concrete as the Nguyen side.', pair: true, color: true },
          { src: 'assets/duplex/moon-second-finish.png?v=4', caption: 'Moon second-floor finishes, so the two homes still feel like a pair.', pair: true, color: true },
          { src: 'assets/duplex/nguyen-specs-1.png', caption: 'Nguyen specifications. The finish in front is a light textured wallpaper, set above a dark wall for contrast. Fixtures include a wall-mounted sink, grab bars, a folding shower seat, and a stair lift.', wide: true, clear: true },
          { src: 'assets/duplex/nguyen-specs-2.png', caption: 'The rest of the Nguyen ensuite: shower tile, a sliding shower door, the vanity mirror, and the vanity light.', wide: true, clear: true }
        ]]
      ],
      gallery: [
        { src: 'assets/duplex/ensuite-perspective.png?v=2', caption: 'Ensuite, perspective. The light texture in front of the dark wainscot is the finish meant to be read first, by eye and by touch. A grab bar and a shower bench keep the room usable from a seated position.', render: true, color: true },
        { src: 'assets/duplex/ensuite-top.png?v=2', caption: 'Ensuite, top view. The toilet, shower, and wall-mounted sink sit on one open path, with grab bars and a folding seat inside the shower.', render: true, color: true },
        { src: 'assets/duplex/ensuite-elevation-1.png?v=2', caption: 'Elevation at the vanity. Textured wallpaper over a dark wall gives Vivian stronger contrast, and the sink is wall-mounted so a wheelchair can pull up to it.', render: true, color: true },
        { src: 'assets/duplex/ensuite-elevation-2.png?v=2', caption: 'Elevation at the shower. A bench seat, handheld shower, and grab bars keep the shower usable while seated, and the sliding door stays out of the turning path.', render: true, color: true }
      ]
    },
    {
      slug: 'interior-design-office',
      title: 'Interior Design Office',
      kind: 'Commercial office',
      course: 'ID 144 · Interior Design I',
      year: 'Fall 2023',
      software: ['Hand drafting'],
      facts: [],
      cover: 'assets/office/furniture-plan.webp',
      cardImage: 'assets/img/office-furniture.webp',
      coverAlt: 'Hand-drafted furniture plan of a design office',
      coverContain: true,
      summary: 'Where it started — a fully hand-drafted office plan built on space-planning fundamentals.',
      description: [
        'A foundational, hand-drafted commercial office layout designed to develop core space-planning principles and drafting fundamentals.',
        'The layout emphasizes clear spatial organization, efficient circulation, and ADA-compliant accessibility to create a functional, well-proportioned workspace.'
      ],
      process: [
        ['Schematic Design', 'Room-by-room studies and bubble plans for reception, conference, private offices, and work areas.', [['assets/office/room-studies.webp', 'Room-by-room studies'], ['assets/office/schematic-plan.webp', 'Schematic floor plan']]],
        ['Space & Furniture Plan', 'Hand-drafted space plan and furniture plan with a lighting legend.', [['assets/office/space-plan.webp', 'Space plan'], ['assets/office/furniture-plan.webp', 'Furniture plan + lighting plan']]],
        ['Elevation & Section', 'Drafted elevation and section details to finish the drawing set.', [['assets/office/elevation-section.webp', 'Elevation plan and cabinet section']]]
      ],
      gallery: [
        { src: 'assets/office/furniture-plan.webp', caption: 'Furniture plan + lighting plan', contain: true, wide: true },
        { src: 'assets/office/space-plan.webp', caption: 'Space plan', contain: true, wide: true }
      ],
      boards: [20]
    }
  ],

  // ----- In the studio --------------------------------------------------------
  // `upcoming`: studio and personal projects still in the works. `phase` is optional:
  // an index into `phases` (0 = Programming … 3 = Rendering) shows a tracker.
  upcoming: [
    { title: 'The Clearing Behavioral Health Clinic', org: 'Studio project · ID 447 · Interior Design IV: Commercial II', tool: 'Revit · Enscape' },
    { title: 'Coastal Home', org: 'Personal project', tool: 'SketchUp · Enscape' }
  ],

  // `toAdd`: finished projects whose case studies are still being written.
  // When one is ready, give it a full entry in `projects` and remove it here.
  toAdd: [
    { title: 'Bedroom Redesign', course: 'ID 243 · Process and Presentation', term: 'Fall 2024' },
    { title: 'Hotel Suite', course: 'ID 248 · Technology Applications I', term: 'Spring 2025' },
    { title: 'Lighting — Residential', course: 'ID 348 · Interior Lighting Design', term: 'Spring 2026' },
    { title: 'Lighting — Commercial', course: 'ID 348 · Interior Lighting Design', term: 'Spring 2026' },
    { title: 'Office Redesign', course: 'ID 447 · Interior Design IV: Commercial II', term: 'Fall 2026' },
    { title: 'Ledford Field Verification', course: 'ID 447 · Interior Design IV: Commercial II', term: 'Fall 2026' },
    { title: 'Kitchen Elevations', course: 'ID 447 · Interior Design IV: Commercial II', term: 'Fall 2026' },
    { title: 'Staging', course: 'Furnitureland South', term: 'Potential' }
  ]
};
