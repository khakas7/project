import express from 'express';
import bodyParser from 'body-parser';
import { createClient } from '@supabase/supabase-js';
import { validationResult } from 'express-validator';
import { validate } from './models/validation.js';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());

app.use(cors())

const supabase = createClient(process.env.SUPABASE_URL ,
     process.env.SUPABASE_URL);


app.get('/',(req,resp) =>{
    resp.send("Welcome to EMIS API");
})

app.post('/login', async(req,resp)=>{
    const {userid, password} = req.body;

    const {data,error} = await supabase
    .auth
    .signInWithPassword({email:userid,password:password});

    if(error){
        return resp.status(401).json({error:error})
    }

    return resp.json({
        message:"login successful",
        token:data.session.access_token,
        user:data.user
    })
})


app.post('/createuser',validate('signupform'),async(req,resp) =>{
    const errors =validationResult(req);
    if(!errors.isEmpty()){
        resp.status(422).json({errors:errors.array()})
        return;
    }
    console.log("My data - ",req.body);
    const records = {
        'firstname':req.body.fname,
        'lastname':req.body.lname,
        'phone':req.body.phone,
        'email':req.body.email,
        'address':req.body.address,
    }
    const {data, error} = await supabase
    .from('users')
    .insert(records)
    if(error){
      return resp.status(400).json(error)
    }

    const {email,password} = req.body;
    const {data:authdata,error:autherror} = await supabase
    .auth
    .signUp({email:email,password:password});
    resp.json("New user account API");
})

app.get('/users', async(req,resp)=>{
    const {data, error} = await supabase
    .from("users")
    .select("*");

    if(error){
        return resp.status(422).json({error:error.message})
    }

    return resp.json({data:data})
})

app.get('/user/:id', async(req,resp)=>{
    const id = Number(req.params.id);
    const {data,error} = await supabase
    .from("users")
    .select("*")
    .eq('id',id)
    .single();

    if(error){
        return resp.status(422).json({error:error.message})
    }

    return resp.json(data)
})

app.put('/user/:id', async(req,resp)=>{
    const id = req.params.id;
    const {data, error} = await supabase
    .from("users")
    .update({
        'firstname':req.body.fname,
        'lastname':req.body.lname,
        'phone':req.body.phone,
        'email':req.body.email,
        'address':req.body.address,
        'role':req.body.role
    })
    .eq('id',Number(id))
    .select()
    .single();

    if(error){
        return resp.status(422).json({error:error.message})
    }

    return resp.json(data)
})

app.delete('/user/:id', async(req,resp)=>{
    const id = req.params.id;
    const {data, error} = await supabase
    .from("users")
    .delete()
    .eq('id', Number(id));

    if(error){
        return resp.status(422).json({error:error.message})
    }

    return resp.json({msg:'Account deleted Successfully'})
})

//////incidence API start here

app.post('/incidence', async(req,resp)=>{
    const {data, error} = await supabase
    .from("incidence")
    .insert({
        'title':req.body.title,
        'location':req.body.location,
        'incidence_type':req.body.type,
        'status':req.body.status,
        'reporter':req.body.userid,
        'impact':req.body.impact

    })
    .select("*");

    if(error){
        resp.status(422).json({error:error.message})
    }

    resp.send.json(data)
})


app.get('/incidence', async(req,resp)=>{
    const {data, error} = await supabase
    .from("incidence")
    .select("*");

    if(error){
        resp.status(422).json({error:error.message})
    }

    resp.send.json({data:data})
})

app.delete('/incidence/:id', async(req,resp)=>{
    const id = req.params.id;
    const {data, error} = await supabase
    .from("incidence")
    .delete()
    .eq('id', id);

    if(error){
        resp.status(422).json({error:error.message})
    }

    resp.send.json({msg:'Account deleted Successfully'})
})

app.put('/incidence/:id', async(req,resp)=>{
    const id = req.params.id;
    const {data, error} = await supabase
    .from("incidence")
    .update({
        'title':req.body.title,
        'location':req.body.location,
        'incidence_type':req.body.type,
        'status':req.body.status,
        'reporter':req.body.userid,
        'impact':req.body.impact

    })
    .eq('id',id);

    if(error){
        resp.status(422).json({error:error.message})
    }

    resp.send.json(data)
})

app.listen(3000,()=>{
    console.log("Server App running on http://localhost:3000");
})
