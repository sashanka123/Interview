require('dotenv').config();
const express = require('express');
const app = express();
const entriesRouter = require('./routes/entries');


app.use(express.json());
app.use('/api/entries', entriesRouter);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});