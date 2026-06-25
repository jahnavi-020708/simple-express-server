const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/',(req,res) =>
{
    res.json({message:'Hello,World'});
});

app.post('/echo',(req,res)=>{
    const body = req.body;
    res.json({echo:body});
});

app.listen(PORT,() =>{
    console.log(`server is running on http://localhost:${PORT}`);
});