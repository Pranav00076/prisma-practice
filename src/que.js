const express = require('express');
const app = express();
app.use((req, res, next) => {
console.log('A', req.method, req.path);
next();
});
app.get('/books/:id', (req, res, next) => {
if (req.params.id === '0') return res.status(404).json({ error: 'not found' });
console.log('B', req.params.id);
next();
});
app.get('/books/:id', (req, res) => {
console.log('C');
res.json({ id: Number(req.params.id) });
});
app.use((req, res) => {
console.log('D');
res.status(404).send('no route');
});
app.listen(8080);