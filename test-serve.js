import fs from 'fs';
import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send(fs.readFileSync('test.html', 'utf-8'));
});

app.use('/assets', express.static('assets'));

app.listen(3000, () => {
    console.log('http://localhost:3000');
});
