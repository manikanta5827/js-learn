import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import * as fs from 'node:fs';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.post('/',(req,res)=>{
    let body = req.body;
    console.log(body)
    fs.writeFileSync('temp.json', JSON.stringify(body, null, 2));
    return res.json({
        status: 'success',
        message: 'webhook triggered',
        timeStamp: new Date()
    })
})

app.listen(3200,()=>{
    console.log(`server runnning on port 3200`);
})
