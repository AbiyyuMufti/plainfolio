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

export const profile = {
  name: 'Muhammad Abiyyu Mufti Hanif',
  shortName: 'Abiyyu Mufti',
  headline: 'Control, robotics and industrial IoT',
  intro:
    'Mechatronics engineer from Bandung, Indonesia, with an Erasmus Mundus master’s degree and seven years of study in Germany, Russia and France. I now lead industrial data projects at CAD-\u2060IT Consultants.',
  interest:
    'My research interest is multi-robot systems: applying advanced control on real robots, and making many robots and connected devices communicate and work together.',
  photo: { src: 'images/mufti.jpg', alt: 'Portrait of Muhammad Abiyyu Mufti Hanif' } satisfies Image,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-abiyyu-mufti-hanif' },
    { label: 'GitHub', href: 'https://github.com/AbiyyuMufti' },
  ] satisfies Link[],
}

export const robotics: Entry[] = [
  {
    title: 'Small blimp with a positioning unit',
    when: 'Bachelor’s thesis',
    context: 'Hochschule Karlsruhe, grade 1.0 (German scale, 1.0 best)',
    text: 'An airship that holds its altitude with PID control and its position with a fuzzy controller. It detects obstacles and locates itself using three anchor points.',
    tags: ['PID', 'Fuzzy control', 'Positioning'],
  },
  {
    title: 'Flight simulation in ROS and Gazebo',
    when: 'Master’s thesis, 2022',
    context: 'ENSMM Besançon, grade 17 / 20',
    text: 'A MATLAB model of aerodynamics and control logic, coupled to a Gazebo simulation through ROS 1 nodes in C++.',
    tags: ['ROS 1', 'Gazebo', 'C++', 'MATLAB'],
  },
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
    title: 'VR driving simulator',
    when: 'Nov 2018 – May 2019',
    context: 'Team of 4, grade 1.0 (German scale, 1.0 best)',
    text: 'A High-Speed Karlsruhe racing car converted into a virtual-reality simulator for driver training. The final version used a fixed platform.',
    part: 'The steering-wheel buttons and pedals as an Arduino game controller, and the circuit and PID position control for an AC motor that moved the platform.',
    tags: ['Arduino', 'PID', 'Motor control'],
  },
  {
    title: 'Rotating Swimming Pixel',
    when: 'Jun 2020 – Aug 2021',
    context: 'Student research assistant, Hochschule Karlsruhe',
    text: 'A rolling sphere for water: an RC car inside a ball with an 8×8 LED lamp, controlled over MQTT and Node-RED. A related project ran light shows across sixteen LED modules from a web application.',
    part: 'For the LED modules, the MQTT protocol on both the microcontroller and web sides, and an energy-saving mode.',
    tags: ['ESP32', 'MQTT', 'Node-RED'],
  },
]

export const smallerProjects: Entry[] = [
  {
    title: 'Car navigation in simulation',
    when: '2021',
    text: 'A car in a Gazebo labyrinth, with ROS mapping, localisation and navigation set up so it can build a map and drive through it.',
    tags: ['ROS', 'Gazebo'],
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
  },
  {
    title: 'TWLS, ThingWorx Local Service',
    when: '2026',
    text: 'A VS Code extension for editing ThingWorx services as local files, with diffs, stash and a conflict check before every push.',
    tags: ['TypeScript', 'VS Code'],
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
