// All the text on the site lives in this file. Edit it here; the layout follows.

export type Image = { src: string; alt: string }
export type Link = { label: string; href: string }

export type Entry = {
  title: string
  when: string
  context?: string
  text: string
  /** What Mufti did personally, for team projects. */
  part?: string
  tags: string[]
  /** Put pictures in public/images and list them as { src: 'images/name.jpg', alt: '...' }. */
  images?: Image[]
  links?: Link[]
}

/** A project shown large. The first one in `featured` sits right under the top photo. */
export type CaseStudy = Entry & {
  /** Short measured facts: [value, what it is]. */
  facts?: [string, string][]
  /** Longer write-up: [heading, text]. */
  story?: [string, string][]
  /** A silent clip in public/video. `poster` is an image path. */
  video?: { src: string; poster: string; alt: string }
}

export const profile = {
  name: 'Muhammad Abiyyu Mufti Hanif',
  shortName: 'Abiyyu Mufti',
  headline: 'Control, robotics and industrial IoT',
  intro:
    'Mechatronics engineer from Bandung, Indonesia, with an Erasmus Mundus master’s degree and seven years of study in Germany, Russia and France. I now lead industrial data projects at CAD-\u2060IT Consultants.',
  interest:
    'My research interest is multi-robot systems: applying advanced control on real robots, and making many robots and connected devices communicate and work together.',
  cover: { src: 'images/blimp.jpg', alt: 'A red, 2.5-metre airship hovering in a university hall above two small positioning modules on the floor' } satisfies Image,
  photo: { src: 'images/mufti.jpg', alt: 'Portrait of Muhammad Abiyyu Mufti Hanif' } satisfies Image,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-abiyyu-mufti-hanif' },
    { label: 'GitHub', href: 'https://github.com/AbiyyuMufti' },
  ] satisfies Link[],
}

// Order here is the order on the page. Move an entry to rearrange.
export const featured: CaseStudy[] = [
  {
    title: 'A small airship that knows where it is',
    when: 'Bachelor’s thesis, 2020',
    context: 'Hochschule Karlsruhe, grade 1.0 (German scale, 1.0 best)',
    text: 'I designed and built an indoor helium blimp that holds its altitude, stops for obstacles and flies to a point in the room by itself.',
    facts: [
      ['2.5 m', 'long, with 300 litres of helium'],
      ['±10 cm', 'position accuracy while it stays still'],
      ['About 50 cm', 'from the target when it navigates by itself'],
    ],
    story: [
      ['The problem', 'The university already had ultrasonic modules that let small drones measure their distance to each other. My task was to build an airship from scratch and make it find its own position with them.'],
      ['What I built', 'The 3D-printed gondola and motor mounts, a custom circuit board around an Arduino Nano 33 IoT, and the flight software with six modes, from manual to fully automatic. A PID controller holds the altitude. Fuzzy controllers handle braking and navigation.'],
      ['A new way to locate it', 'The earlier method used two anchor points. I proposed and tested one with three, which gives the position from the three measured distances.'],
      ['What did not work well', 'The faster it flies, the less accurate the position gets, because the three distances are measured one after another. It also does not turn exactly around its gondola, and one front sensor sees few obstacles. I recommended a Kalman filter and a camera or lidar as next steps.'],
    ],
    video: { src: 'video/blimp-flight.mp4', poster: 'images/blimp-flight.jpg', alt: 'The airship in flight, then flying above the anchor modules on the floor' },
    images: [
      { src: 'images/blimp-gondola.jpg', alt: 'Red 3D-printed gondola carrying the electronics and ultrasonic sensors' },
      { src: 'images/blimp-board.jpg', alt: 'Green custom circuit board labelled for the airship, without its microcontroller' },
    ],
    tags: ['PID', 'Fuzzy control', 'Arduino', 'PCB design', '3D printing', 'Ultrasonic positioning'],
  },
  {
    title: 'Surface-to-surface missile simulation in ROS and Gazebo',
    when: 'Master’s thesis, 2022',
    context: 'ENSMM Besançon with PT Dirgantara Indonesia, grade 17 / 20',
    text: 'A MATLAB / Simulink model of the aerodynamics and control logic, coupled to a Gazebo simulation through a custom plugin and ROS 1 nodes in C++, and shown flying over terrain worlds. It simulates flight only; the warhead is not modelled.',
    tags: ['ROS 1', 'Gazebo', 'C++', 'MATLAB / Simulink'],
    links: [{ label: 'View the code', href: 'https://github.com/AbiyyuMufti/ssm_gazebo' }],
  },
  {
    title: 'VR driving simulator',
    when: 'Nov 2018 – May 2019',
    context: 'Team of 4, grade 1.0 (German scale, 1.0 best)',
    text: 'A High-Speed Karlsruhe racing car converted into a virtual-reality simulator for driver training. The final version used a fixed platform.',
    part: 'The steering-wheel buttons and pedals as an Arduino game controller, and the circuit and PID position control for an AC motor that moved the platform.',
    images: [{ src: 'images/simulator.jpg', alt: 'Blue formula-style racing car mounted on an aluminium frame with electric motors' }],
    tags: ['Arduino', 'PID', 'Motor control'],
  },
  {
    title: 'Rotating Swimming Pixel',
    when: 'Jun 2020 – Aug 2021',
    context: 'Student research assistant, Hochschule Karlsruhe',
    text: 'A rolling sphere for water: an RC car inside a ball with an 8×8 LED lamp, controlled over MQTT and Node-RED. A related project ran light shows across sixteen LED modules from a web application.',
    part: 'For the LED modules, the MQTT protocol on both the microcontroller and web sides, and an energy-saving mode.',
    images: [{ src: 'images/swimming-pixel.jpg', alt: 'Three clear spheres on stone, each with a small red and orange car and coloured LEDs inside' }],
    tags: ['ESP32', 'MQTT', 'Node-RED'],
    links: [{ label: 'View the code', href: 'https://github.com/AbiyyuMufti/RotatingSwimmingPixel' }],
  },
]

export const smallerProjects: Entry[] = [
  {
    title: 'Autonomous model car',
    when: 'Oct 2020 – Sep 2021',
    context: 'Carolo-Cup team project, Hochschule Karlsruhe',
    text: 'A student competition car, moved from its old computer to an Intel NUC. This was project work; the team did not compete.',
    part: 'Lane detection in C++ and OpenCV, then the ROS structure that runs several vision programs in parallel and connects the vision, control and decision-making parts.',
    tags: ['ROS', 'C++', 'OpenCV'],
  },
  {
    title: 'Intelligent crutch',
    when: 'Mar – Jul 2021',
    context: 'Proof-of-concept prototype, team of 6',
    text: 'A pair of crutches that measures foot load, warns the user on overload and streams the data to a phone app.',
    part: 'The ESP32 firmware on both crutches, and the Bluetooth protocol linking the crutches to each other and to the app.',
    tags: ['ESP32', 'BLE', 'Firmware'],
  },
  {
    title: 'Car navigation in simulation',
    when: '2021',
    text: 'A car in a Gazebo labyrinth, with ROS mapping, localisation and navigation set up so it can build a map and drive through it.',
    tags: ['ROS', 'Gazebo'],
    links: [{ label: 'View the code', href: 'https://github.com/AbiyyuMufti/AUTOROS' }],
  },
  {
    title: 'Bad-pixel correction',
    when: '2021',
    text: 'A Python desktop program that finds and corrects bad pixels, pixel clusters and line defects in grayscale images.',
    tags: ['Python', 'OpenCV', 'PyQt5'],
  },
  {
    title: 'Denavit-Hartenberg converter',
    when: '2021, team of 3',
    text: 'A MATLAB application that computes a robot’s Denavit-Hartenberg parameters from its joint frames, checks them and draws the robot.',
    tags: ['MATLAB', 'Kinematics'],
  },
  {
    title: 'Comb or brush?',
    when: '2021, team of 2',
    text: 'Image classification with our own decision tree, k-NN and random forest implementations, compared with a Keras CNN.',
    tags: ['Python', 'OpenCV', 'Keras'],
  },
]

export const industry: Entry[] = [
  {
    title: 'OEE reporting across many plants',
    when: 'Sep 2026 – present',
    context: 'Developer, global consumer-goods manufacturer',
    text: 'Bringing equipment-effectiveness data from many plants into Siemens Insights Hub. I designed the reporting data model, built the pipelines and the Tableau dashboard, and wrote a Python tool that migrates Tableau data sources. In development.',
    tags: ['Insights Hub', 'Tableau', 'Python'],
  },
  {
    title: 'Digital OEE for about 300 machines',
    when: 'Jul 2025 – present',
    context: 'Project lead, team of 4. Food and beverage, Thailand',
    text: 'A pipeline from PLCs through Kepware to ThingWorx, with machine-status and KPI logic for 6 lines. KPIs are ready shortly after the data arrives, replacing slower manual reporting.',
    tags: ['ThingWorx', 'Kepware', 'InfluxDB'],
  },
  {
    title: 'Stock forecasting for car production',
    when: 'Aug 2024 – Jul 2025',
    context: 'Project lead, team of 6. Automotive, Thailand',
    text: 'A day-by-day stock balance for material planning, led from data model to go-live and support. The client credited it with preventing losses of more than THB 20 million.',
    tags: ['Go', 'REST APIs', 'SQL'],
  },
  {
    title: 'Data platform for a pilot line',
    when: 'Aug 2023 – Aug 2024',
    context: 'Technical lead, team of 8. Semiconductors, Singapore',
    text: 'CAN-bus data acquisition, storage and exploratory analysis for a pilot production line.',
    tags: ['CAN bus', 'TimescaleDB', 'MinIO', 'Python'],
  },
  {
    title: 'Weighing scales, connected',
    when: 'Mar – Aug 2023',
    context: 'Food and beverage, UK',
    text: 'Integrated weighing scales into Insights Hub with Node-RED and built the dashboards.',
    tags: ['Insights Hub', 'Node-RED'],
  },
  {
    title: 'Port crane monitoring',
    when: 'Oct 2022 – Aug 2023',
    context: 'Port digitalization, Indonesia',
    text: 'Three modules for ship-to-shore cranes: condition monitoring, residual cycle analysis and power consumption.',
    tags: ['ThingWorx'],
  },
]

export const software: Entry[] = [
  {
    title: 'Bubasha Finance Tracker',
    when: '2026',
    text: 'A phone-first household finance app with a monthly plan, a daily spending limit and balance checks against bank apps.',
    tags: ['React', 'TypeScript', 'Supabase'],
    links: [{ label: 'View the code', href: 'https://github.com/AbiyyuMufti/BubashaFinanceTracker' }],
  },
  {
    title: 'TWLS, ThingWorx Local Service',
    when: '2026',
    text: 'A VS Code extension for editing ThingWorx services as local files, with diffs, stash and a conflict check before every push.',
    tags: ['TypeScript', 'VS Code'],
    links: [{ label: 'View the code', href: 'https://github.com/AbiyyuMufti/twls' }],
  },
  {
    title: 'Orenji Cashier',
    when: '2026',
    text: 'A point-of-sale web app in live use by a small family business.',
    tags: ['React', 'TypeScript', 'Supabase'],
  },
  {
    title: 'DrawioERDGenerator',
    when: '2026',
    text: 'Generates draw.io entity-relationship diagrams from a database schema.',
    tags: ['Python'],
    links: [{ label: 'View the code', href: 'https://github.com/AbiyyuMufti/DrawioERDGenerator' }],
  },
]

export const education = [
  {
    title: 'M.Sc. Mechatronic and Micro-Mechatronic Systems (EU4M)',
    when: '2020 – 2022',
    text: 'Erasmus Mundus Joint Master’s Degree. Hochschule Karlsruhe (Germany), Ivanovo State Power Engineering University (Russia) and ENSMM Besançon (France). Final grade 1.4 on the German scale, where 1.0 is best.',
  },
  {
    title: 'B.Eng. Mechatronics',
    when: '2015 – 2020',
    text: 'Hochschule Karlsruhe, Germany. Bachelor’s thesis and development project both graded 1.0.',
  },
]

export const earlierRoles = [
  { title: 'Student research assistant, Hochschule Karlsruhe', when: '2020 – 2021', text: 'Sensor-node firmware in C on FreeRTOS, and connected robots over MQTT.' },
  { title: 'Working student, Robert Bosch, Stuttgart', when: '2018 – 2020', text: 'Simulation models and test automation for vehicle power systems.' },
  { title: 'Student assistant, IoT Tech Café, Karlsruhe', when: '2019 – 2020', text: 'Weekly sessions with Arduino, Raspberry Pi and electronics projects.' },
  { title: 'Intern, then working student, Siemens, Karlsruhe', when: '2017 – 2018', text: 'Unit tests in Python, circuit design and a Windows service in C#.' },
  { title: 'Tutor, Advanced Mathematics 3, Karlsruhe', when: '2017', text: 'Led student exercise groups, in German.' },
]

export const skills = [
  { group: 'Control, robotics and vision', items: 'PID, polynomial and state-space control, observers, fuzzy control, MATLAB / Simulink, ROS 1, Gazebo, OpenCV, Fusion 360' },
  { group: 'Embedded and IoT', items: 'C / C++, FreeRTOS, ESP32, Arduino, Raspberry Pi, BLE, MQTT, Node-RED, CAN bus' },
  { group: 'Software and data', items: 'TypeScript, React, Node.js, Go, Python, PostgreSQL, SQL Server, TimescaleDB, InfluxDB' },
  { group: 'Industrial data', items: 'ThingWorx, Siemens Insights Hub, Kepware, Power BI, Tableau, Azure' },
  { group: 'Languages', items: 'Indonesian (native), English (professional), German (fluent), French, Russian and Arabic (elementary)' },
]
