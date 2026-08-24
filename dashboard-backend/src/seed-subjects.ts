import { db } from './db';
import { subjects } from './schema';

const subjectsSeed = [
  { departmentId: 1, code: 'MATH', name: 'Mathematics', description: 'Algebra, calculus, and applied mathematics' },
  { departmentId: 2, code: 'SCI', name: 'Science', description: 'Physics, chemistry, and biology' },
  { departmentId: 3, code: 'ENG', name: 'English', description: 'Language arts and literature' },
  { departmentId: 4, code: 'CS', name: 'Computer Science', description: 'Programming and computational thinking' },
  { departmentId: 5, code: 'HIST', name: 'History', description: 'World and regional history' },
];

async function seed() {
  await db.insert(subjects).values(subjectsSeed);
  console.log(`Inserted ${subjectsSeed.length} subjects.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
