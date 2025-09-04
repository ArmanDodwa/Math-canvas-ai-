import express from 'express';
import imageRoute from './Routes/ai.router.js'

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.use('/api', imageRoute)

app.listen(process.env.PORT,()=>{
    console.log('run server')
})