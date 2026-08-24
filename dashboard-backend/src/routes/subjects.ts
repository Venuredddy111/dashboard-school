import express from 'express';
import { and, desc, eq, getTableColumns, ilike, or, sql } from 'drizzle-orm';
import { db } from '../db.js';
import { departments, subjects } from '../schema.js';

const router = express.Router();

// GET all subjects with optional search , filtering and pagination 
router.get('/', async (req, res) => {
    try {
        const { search , department , page = 1 , limit = 10 } = req.query;
        const currentPage = Math.max(1 , parseInt(String(page), 10) || 1);
        const limitPerPage = Math.min(Math.max(1 ,  parseInt(String(limit), 10) || 10) , 100) //Max

        const offset = (currentPage - 1)* limitPerPage;
         const filterConditions = [];

        // if search query exists , filter works by subject name or subject code 
        if(search) {
            filterConditions.push(
                or(
ilike(subjects.name , `%${search}%`),
ilike(subjects.code, `%${search}%`)
                )
            )
        }
        // if department filter exists , match department name
        if(department) {
const deptPattern = `%${String(department).replace(/[%_]/g, '\\$&')}%`;
            filterConditions.push(ilike(departments.name , deptPattern))
        }
        
        // combine all filters using and if exists
        const whereClause = filterConditions.length > 0 ? and (...filterConditions) : undefined;

        const countResult = await db.select({count : sql<number>`count(*)`})
        .from(subjects)
        .leftJoin(departments , eq(subjects.departmentId , departments.id))
        .where(whereClause);

        const totalCount = countResult[0]?.count ?? 0;

        const subjectsList = await db
        .select({
            ...getTableColumns(subjects),
            department : departments.name
        }).from(subjects).leftJoin(departments , eq(subjects.departmentId , departments.id))
        .where(whereClause)
        .orderBy(desc(subjects.createdAt))
        .limit(limitPerPage)
        .offset(offset)

        res.status(200).json({
            data : subjectsList,
            pagination : {
                page : currentPage ,
                limit : limitPerPage ,
                total : totalCount ,
                totalPages : Math.ceil(totalCount / limitPerPage)
            }
        })
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// GET /subjects/:id - get a single subject
router.get('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await db.select().from(subjects).where(eq(subjects.id, id));
        if (!result[0]) {
            return res.status(404).json({ error: 'Subject not found' });
        }
        res.json(result[0]);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// POST /subjects - create a subject
router.post('/', async (req, res) => {
    try {
        const { departmentId, name, code, description } = req.body;
        const [created] = await db
            .insert(subjects)
            .values({ departmentId, name, code, description })
            .returning();
        res.status(201).json(created);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// PUT /subjects/:id - update a subject
router.put('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { departmentId, name, code, description } = req.body;
        const [updated] = await db
            .update(subjects)
            .set({ departmentId, name, code, description, updatedAt: new Date() })
            .where(eq(subjects.id, id))
            .returning();
        if (!updated) {
            return res.status(404).json({ error: 'Subject not found' });
        }
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// DELETE /subjects/:id - delete a subject
router.delete('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const [deleted] = await db.delete(subjects).where(eq(subjects.id, id)).returning();
        if (!deleted) {
            return res.status(404).json({ error: 'Subject not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

export default router;
