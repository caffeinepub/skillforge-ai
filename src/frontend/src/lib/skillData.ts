import type { CreateSkillInput, SkillCategory, Variant_intermediate_beginner_advanced } from '../backend';

export const INITIAL_SKILLS: CreateSkillInput[] = [
  // AI & Data Science Skills
  {
    title: 'Python Fundamentals',
    description: 'Master Python programming from basics to advanced concepts. Learn syntax, data structures, and object-oriented programming.',
    category: 'aiDataScience' as SkillCategory,
    difficultyLevel: 'beginner' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(20),
    xpReward: BigInt(100),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'Introduction to Python',
          moduleDescription: 'Learn Python basics, syntax, and your first program',
          estimatedDuration: BigInt(2),
          exercises: ['Write a Hello World program', 'Create variables and print them'],
        },
        {
          moduleTitle: 'Data Types and Variables',
          moduleDescription: 'Understanding Python data types and variable assignment',
          estimatedDuration: BigInt(3),
          exercises: ['Work with strings, integers, and floats', 'Type conversion exercises'],
        },
        {
          moduleTitle: 'Control Flow',
          moduleDescription: 'Master if statements, loops, and conditional logic',
          estimatedDuration: BigInt(4),
          exercises: ['Create if-else conditions', 'Write for and while loops'],
        },
      ],
      practiceExercises: [
        'Build a calculator program',
        'Create a number guessing game',
        'Implement a to-do list manager',
      ],
      miniProject: 'Build a personal expense tracker that stores and analyzes spending data',
      skillQuizId: BigInt(1),
    },
  },
  {
    title: 'NumPy for Data Science',
    description: 'Learn NumPy for numerical computing and data manipulation. Master arrays, matrices, and mathematical operations.',
    category: 'aiDataScience' as SkillCategory,
    difficultyLevel: 'intermediate' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(15),
    xpReward: BigInt(150),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'NumPy Arrays',
          moduleDescription: 'Create and manipulate NumPy arrays',
          estimatedDuration: BigInt(3),
          exercises: ['Create 1D and 2D arrays', 'Array indexing and slicing'],
        },
        {
          moduleTitle: 'Array Operations',
          moduleDescription: 'Perform mathematical operations on arrays',
          estimatedDuration: BigInt(4),
          exercises: ['Element-wise operations', 'Broadcasting exercises'],
        },
      ],
      practiceExercises: ['Matrix multiplication', 'Statistical analysis', 'Data normalization'],
      miniProject: 'Analyze a dataset using NumPy operations and generate insights',
      skillQuizId: BigInt(2),
    },
  },
  {
    title: 'Machine Learning Basics',
    description: 'Introduction to machine learning concepts, algorithms, and practical applications.',
    category: 'aiDataScience' as SkillCategory,
    difficultyLevel: 'advanced' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(30),
    xpReward: BigInt(250),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'ML Fundamentals',
          moduleDescription: 'Understanding supervised and unsupervised learning',
          estimatedDuration: BigInt(5),
          exercises: ['Identify ML problem types', 'Understand training vs testing'],
        },
        {
          moduleTitle: 'Linear Regression',
          moduleDescription: 'Build your first ML model',
          estimatedDuration: BigInt(6),
          exercises: ['Implement linear regression', 'Evaluate model performance'],
        },
      ],
      practiceExercises: ['Train a classification model', 'Feature engineering', 'Model evaluation'],
      miniProject: 'Build a house price prediction model using real estate data',
      skillQuizId: BigInt(3),
    },
  },
  // Software Development Skills
  {
    title: 'HTML & CSS Fundamentals',
    description: 'Learn to build beautiful, responsive websites with HTML and CSS.',
    category: 'softwareDevelopment' as SkillCategory,
    difficultyLevel: 'beginner' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(18),
    xpReward: BigInt(100),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'HTML Basics',
          moduleDescription: 'Structure web pages with HTML elements',
          estimatedDuration: BigInt(3),
          exercises: ['Create HTML document structure', 'Use semantic HTML tags'],
        },
        {
          moduleTitle: 'CSS Styling',
          moduleDescription: 'Style web pages with CSS',
          estimatedDuration: BigInt(4),
          exercises: ['Apply colors and fonts', 'Create layouts with flexbox'],
        },
      ],
      practiceExercises: ['Build a personal portfolio page', 'Create a responsive navigation', 'Style a blog layout'],
      miniProject: 'Design and build a complete landing page for a product',
      skillQuizId: BigInt(4),
    },
  },
  {
    title: 'JavaScript Essentials',
    description: 'Master JavaScript programming for interactive web applications.',
    category: 'softwareDevelopment' as SkillCategory,
    difficultyLevel: 'intermediate' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(25),
    xpReward: BigInt(150),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'JavaScript Basics',
          moduleDescription: 'Variables, functions, and control flow',
          estimatedDuration: BigInt(4),
          exercises: ['Write functions', 'Work with arrays and objects'],
        },
        {
          moduleTitle: 'DOM Manipulation',
          moduleDescription: 'Interact with web pages dynamically',
          estimatedDuration: BigInt(5),
          exercises: ['Select and modify elements', 'Handle user events'],
        },
      ],
      practiceExercises: ['Build an interactive form', 'Create a dynamic to-do app', 'Implement a modal dialog'],
      miniProject: 'Build a weather dashboard that fetches and displays data',
      skillQuizId: BigInt(5),
    },
  },
  {
    title: 'React Development',
    description: 'Build modern web applications with React and component-based architecture.',
    category: 'softwareDevelopment' as SkillCategory,
    difficultyLevel: 'advanced' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(35),
    xpReward: BigInt(250),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'React Components',
          moduleDescription: 'Create reusable UI components',
          estimatedDuration: BigInt(6),
          exercises: ['Build functional components', 'Use props and state'],
        },
        {
          moduleTitle: 'React Hooks',
          moduleDescription: 'Master useState, useEffect, and custom hooks',
          estimatedDuration: BigInt(7),
          exercises: ['Manage component state', 'Handle side effects'],
        },
      ],
      practiceExercises: ['Build a counter app', 'Create a data fetching component', 'Implement routing'],
      miniProject: 'Build a full-featured task management application',
      skillQuizId: BigInt(6),
    },
  },
  // Game Development Skills
  {
    title: 'C++ for Game Development',
    description: 'Learn C++ programming fundamentals for game development.',
    category: 'gameDevelopment' as SkillCategory,
    difficultyLevel: 'beginner' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(28),
    xpReward: BigInt(120),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'C++ Basics',
          moduleDescription: 'Syntax, variables, and data types',
          estimatedDuration: BigInt(5),
          exercises: ['Write basic C++ programs', 'Work with pointers'],
        },
        {
          moduleTitle: 'Object-Oriented Programming',
          moduleDescription: 'Classes, objects, and inheritance',
          estimatedDuration: BigInt(6),
          exercises: ['Create classes', 'Implement inheritance'],
        },
      ],
      practiceExercises: ['Build a text-based game', 'Create a simple physics simulation', 'Implement game entities'],
      miniProject: 'Develop a console-based RPG battle system',
      skillQuizId: BigInt(7),
    },
  },
  {
    title: 'Unity Game Engine',
    description: 'Create 2D and 3D games with Unity game engine.',
    category: 'gameDevelopment' as SkillCategory,
    difficultyLevel: 'intermediate' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(40),
    xpReward: BigInt(200),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'Unity Interface',
          moduleDescription: 'Navigate Unity editor and create scenes',
          estimatedDuration: BigInt(4),
          exercises: ['Create game objects', 'Use the Unity editor'],
        },
        {
          moduleTitle: 'Unity Scripting',
          moduleDescription: 'Write C# scripts for game logic',
          estimatedDuration: BigInt(8),
          exercises: ['Create player movement', 'Implement collision detection'],
        },
      ],
      practiceExercises: ['Build a platformer level', 'Create enemy AI', 'Implement scoring system'],
      miniProject: 'Develop a complete 2D platformer game with multiple levels',
      skillQuizId: BigInt(8),
    },
  },
  // Cybersecurity Skills
  {
    title: 'Networking Fundamentals',
    description: 'Understand computer networks, protocols, and security basics.',
    category: 'cybersecurity' as SkillCategory,
    difficultyLevel: 'beginner' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(22),
    xpReward: BigInt(110),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'Network Basics',
          moduleDescription: 'OSI model, TCP/IP, and network devices',
          estimatedDuration: BigInt(4),
          exercises: ['Identify network layers', 'Understand IP addressing'],
        },
        {
          moduleTitle: 'Network Protocols',
          moduleDescription: 'HTTP, HTTPS, DNS, and more',
          estimatedDuration: BigInt(5),
          exercises: ['Analyze network traffic', 'Configure DNS'],
        },
      ],
      practiceExercises: ['Set up a local network', 'Troubleshoot connectivity', 'Configure firewall rules'],
      miniProject: 'Design and document a secure network architecture',
      skillQuizId: BigInt(9),
    },
  },
  {
    title: 'Ethical Hacking Basics',
    description: 'Learn ethical hacking techniques and penetration testing fundamentals.',
    category: 'cybersecurity' as SkillCategory,
    difficultyLevel: 'advanced' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(35),
    xpReward: BigInt(250),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'Reconnaissance',
          moduleDescription: 'Information gathering and footprinting',
          estimatedDuration: BigInt(6),
          exercises: ['Perform OSINT', 'Use scanning tools'],
        },
        {
          moduleTitle: 'Vulnerability Assessment',
          moduleDescription: 'Identify and analyze security weaknesses',
          estimatedDuration: BigInt(7),
          exercises: ['Scan for vulnerabilities', 'Analyze results'],
        },
      ],
      practiceExercises: ['Perform a security audit', 'Test web application security', 'Write a penetration test report'],
      miniProject: 'Conduct a full penetration test on a practice environment',
      skillQuizId: BigInt(10),
    },
  },
  // Robotics & IoT Skills
  {
    title: 'Arduino Programming',
    description: 'Learn to program Arduino microcontrollers for IoT projects.',
    category: 'robotics' as SkillCategory,
    difficultyLevel: 'beginner' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(20),
    xpReward: BigInt(100),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'Arduino Basics',
          moduleDescription: 'Setup, digital I/O, and basic circuits',
          estimatedDuration: BigInt(4),
          exercises: ['Blink an LED', 'Read button input'],
        },
        {
          moduleTitle: 'Sensors and Actuators',
          moduleDescription: 'Work with various sensors and motors',
          estimatedDuration: BigInt(5),
          exercises: ['Read temperature sensor', 'Control a servo motor'],
        },
      ],
      practiceExercises: ['Build a light sensor circuit', 'Create a distance alarm', 'Control RGB LED'],
      miniProject: 'Build an automated plant watering system',
      skillQuizId: BigInt(11),
    },
  },
  {
    title: 'IoT Systems Design',
    description: 'Design and implement complete IoT systems with cloud connectivity.',
    category: 'robotics' as SkillCategory,
    difficultyLevel: 'advanced' as Variant_intermediate_beginner_advanced,
    estimatedDuration: BigInt(38),
    xpReward: BigInt(250),
    contentStructure: {
      microLessons: [
        {
          moduleTitle: 'IoT Architecture',
          moduleDescription: 'Understand IoT system components and design',
          estimatedDuration: BigInt(6),
          exercises: ['Design IoT architecture', 'Choose communication protocols'],
        },
        {
          moduleTitle: 'Cloud Integration',
          moduleDescription: 'Connect devices to cloud platforms',
          estimatedDuration: BigInt(8),
          exercises: ['Send data to cloud', 'Implement remote control'],
        },
      ],
      practiceExercises: ['Build a weather station', 'Create a smart home device', 'Implement data analytics'],
      miniProject: 'Develop a complete smart home monitoring system',
      skillQuizId: BigInt(12),
    },
  },
];
