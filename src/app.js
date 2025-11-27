import express from 'express';
import {champRoute} from './routes/router.js';


const PORT = 1234 || 4321;

const app = express();


app.use(express.json());

app.use('/', champRoute)

app.listen(PORT, () =>{
    console.log(`http://localhost:${PORT}`)
})

