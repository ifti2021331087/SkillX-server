const express=require('express');
const cors=require('cors');
const app=express();
require('dotenv').config();
const port=process.env.PORT || 5001;
const { MongoClient, ServerApiVersion } = require('mongodb');


const corsConfig={
    origin:"*",
    credential:true,
    method:["GET","POST","PUT","DELETE"]
}
app.options("",cors(corsConfig));
app.use(cors(corsConfig));
app.use(express.json());


app.get("/",(req,res)=>{
    res.send("GearUp server is running...");
})



const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dxoja8w.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    client.connect();
    const tutorCollection=client.db('SkillX').collection('tutors');

    app.get('/tutors',async(req,res)=>{
        const cursor=tutorCollection.find();
        const result=await cursor.toArray();
        res.send(result);
    })

    app.get('/tutors/:category',async(req,res)=>{
        const category=req.params.category;
        const query={category:category};
        const cursor=await tutorCollection.find(query);
        const result=await cursor.toArray();
        res.send(result);
    })






    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
  }
}
run().catch(console.dir);
app.listen(port, () => {
    console.log(`Broh... server is running on port ${port}`);
});