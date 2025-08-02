import express from 'express'
import mongoose from 'mongoose'
import pool from '../db/db.js'
const router=express.Router()

import  { users }  from '../models/usermodel.js'
router.get('/',async (req,res) =>{
    try{
        const query="Select * from users";
        const result=await pool.query(query);
        return res.status(200).json(result);

    }catch (error){
        console.log(error.message);
        res.status(500).send({message:error.message})
    }
});
router.get('/:id',async (req,res) => {
    const id =Number(req.params.id);
    let conn;
    try{
       conn=await pool.getConnection();
       const result=await conn.query('SELECT firstname,email,password FROM users WHERE id=?',[id])
        console.log(result[0]);
        
         return res.status(200).json(result)
        
            
        
       
    } catch (error){
        console.log(error.message);
        res.status(500).send({message:error.message});

    }
});
router.post('/',async (req,res) => {
    try{
        if(!req.body.firstname ||!req.body.email||!req.body.password){
            return res.status(400).send({
               message:'fill all fields'
            });
        }
       const newuser={
        firstname:req.body.firstname,
        email:req.body.email,
        password:req.body.password,
       };
       const sql="Insert into users(firstname,email,password) values(?,?,?)";
       const result=await pool.query(sql,[newuser.firstname,newuser.email,newuser.password]) 
       if(result){
       return res.status(201).send(result)
       console.log("user created");
       }
       
    }
    catch (error){
           console.log(error.message);
           
    }

});
router.delete('/:id',async (req,res) => {
    const id =Number(req.params.id);
    try{
    
    const sql="Delete from users where id=?";
    const result=await pool.query(sql,[id]);
    if(!result){
        return res.status(404).json({message:'book not found'});
         
    }
    return res.status(200).send({message:'book deleted'})
    }catch(error){
console.log(error.message);
res.status(500).send({message:error.message});
    }
});


router.get('/edit/:id',async (request,response) => {
     const id =Number(request.params.id);
     let conn;
    try{
        conn= await pool.getConnection();
        const result=await conn.query('SELECT * FROM users WHERE id=?',[id]);
        console.log(result[0]);
        return response.status(200).json(result[0]);

    }catch (error){
        console.log(error.message);
        res.status(500).send({message:error.message})
    }
});
router.put('/edit0/:id',async (req,res) => {
    const id =Number(req.params.id);
    try{
            if(!req.body.firstname||!req.body.email|!req.body.password){
                return res.status(400).send({message:'enter required filleds'})
            }
            
            const sql="UPDATE users SET firstname=?,email=?,password=? WHERE id=?";
            const result=await pool.query(sql,[req.body.firstname,req.body.email,req.body.password,id]);
            if(!result){
                return res.status(404).json({message:'book not found'})
            }
            console.log("updated")
    }catch(error){
        console.log(error.message);
        
    }
});
export default router;