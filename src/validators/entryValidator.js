const { z } = require('zod');


const entryBase = z.object({
title: z.string().min(1),
type: z.enum(['MOVIE', 'TV_SHOW']),
director: z.string().min(1),
budget: z.number().nonnegative(),
location: z.string().min(1),
duration: z.string().min(1),
yearTime: z.string().min(1)
});


const createEntrySchema = entryBase;
const updateEntrySchema = entryBase.partial();


module.exports = { createEntrySchema, updateEntrySchema };