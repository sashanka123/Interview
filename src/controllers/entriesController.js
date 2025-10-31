const prisma = require('../db');
const { createEntrySchema, updateEntrySchema } = require('../validators/entryValidator');


async function createEntry(req, res) {
try {
const parsed = createEntrySchema.parse(req.body);
const created = await prisma.entry.create({ data: parsed });
res.status(201).json(created);
} catch (err) {
if (err.name === 'ZodError') {
return res.status(400).json({ error: err.errors });
}
console.error(err);
res.status(500).json({ error: 'Server error' });
}
}


async function listEntries(req, res) {
try {
const page = Math.max(parseInt(req.query.page || '1', 10), 1);
const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);
const skip = (page - 1) * limit;


const [total, entries] = await Promise.all([
prisma.entry.count(),
prisma.entry.findMany({
skip,
take: limit,
orderBy: { createdAt: 'desc' }
})
]);


res.json({ page, limit, total, entries });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
}


async function updateEntry(req, res) {
try {
const id = parseInt(req.params.id, 10);
if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });


const parsed = updateEntrySchema.parse(req.body);


const updated = await prisma.entry.update({ where: { id }, data: parsed });
res.json(updated);
} catch (err) {
if (err.name === 'ZodError') return res.status(400).json({ error: err.errors });
if (err.code === 'P2025') return res.status(404).json({ error: 'Entry not found' });
console.error(err);
res.status(500).json({ error: 'Server error' });
}
}


async function deleteEntry(req, res) {
try {
const id = parseInt(req.params.id, 10);
if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });


await prisma.entry.delete({ where: { id } });
res.status(204).send();
} catch (err) {
if (err.code === 'P2025') return res.status(404).json({ error: 'Entry not found' });
console.error(err);
res.status(500).json({ error: 'Server error' });
}
}

async function searchEntries(req, res) {
  try {
    const q = (req.query.title || '').toString();
    if (!q) return res.status(400).json({ error: 'title query parameter required' });

    const entries = await prisma.entry.findMany({
      where: { title: { contains: q, mode: 'insensitive' } },
    });

    res.json(entries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
module.exports = { createEntry, listEntries, updateEntry, deleteEntry, searchEntries };