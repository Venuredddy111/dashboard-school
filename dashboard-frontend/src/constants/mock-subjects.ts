import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  // Course 1: Computer Science
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description: "Fundamentals of programming logic, problem-solving, algorithms, and basic data structures using Python.",
    createdAt: "2026-01-15T08:00:00Z",
  },
  {
    id: 2,
    code: "CS201",
    name: "Data Structures & Algorithms",
    department: "CS",
    description: "In-depth study of linear and non-linear data structures, algorithm design strategies, and time/space complexity analysis.",
    createdAt: "2026-01-16T08:00:00Z",
  },
  {
    id: 3,
    code: "CS301",
    name: "Database Management Systems",
    department: "CS",
    description: "Relational database design, SQL querying, normalization, indexing, transaction management, and introduction to NoSQL databases.",
    createdAt: "2026-01-17T08:00:00Z",
  },
  {
    id: 4,
    code: "CS401",
    name: "Artificial Intelligence",
    department: "CS",
    description: "Core AI principles including state-space search techniques, knowledge representation, machine learning models, and neural networks.",
    createdAt: "2026-01-18T08:00:00Z",
  },

  // Course 2: Mathematics
  {
    id: 5,
    code: "MATH101",
    name: "Calculus I",
    department: "Math",
    description: "Limits, continuity, rates of change, differentiation, optimization problems, and fundamental principles of integration.",
    createdAt: "2026-01-19T08:00:00Z",
  },
  {
    id: 6,
    code: "MATH201",
    name: "Linear Algebra",
    department: "Math",
    description: "Vector spaces, linear transformations, matrices, determinants, eigenvalues, eigenvectors, and real-world applications.",
    createdAt: "2026-01-20T08:00:00Z",
  },
  {
    id: 7,
    code: "MATH301",
    name: "Probability & Statistics",
    department: "Math",
    description: "Random variables, probability distributions, hypothesis testing, confidence intervals, regression analysis, and data interpretation.",
    createdAt: "2026-01-21T08:00:00Z",
  },
  {
    id: 8,
    code: "MATH401",
    name: "Discrete Mathematics",
    department: "Math",
    description: "Mathematical logic, set theory, combinatorics, graph theory, and formal proof methods essential for computer science.",
    createdAt: "2026-01-22T08:00:00Z",
  },

  // Course 3: English & Literature
  {
    id: 9,
    code: "ENG101",
    name: "Academic Writing & Rhetoric",
    department: "English",
    description: "Focus on critical reading, analytical essay writing, research methodologies, and persuasive argumentative techniques.",
    createdAt: "2026-01-23T08:00:00Z",
  },
  {
    id: 10,
    code: "ENG201",
    name: "World Literature Classics",
    department: "English",
    description: "Comprehensive survey of influential literary works across major global historical eras and diverse cultural movements.",
    createdAt: "2026-01-24T08:00:00Z",
  },
  {
    id: 11,
    code: "ENG301",
    name: "Modern Fiction & Narrative",
    department: "Literature",
    description: "Critical exploration of 20th and 21st-century novel innovations, narrative voice, modernism, and contemporary thematic trends.",
    createdAt: "2026-01-25T08:00:00Z",
  },
  {
    id: 12,
    code: "ENG401",
    name: "Creative Writing Workshop",
    department: "Literature",
    description: "Advanced fiction and poetry workshop emphasizing original creative writing, structural critique, and editorial revision.",
    createdAt: "2026-01-26T08:00:00Z",
  },
];
