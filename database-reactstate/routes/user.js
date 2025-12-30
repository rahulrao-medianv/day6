const middle1 = require('../middlewares/validation');
const express = require('express');
const pool = require('../database/db');

const router = express.Router();

router.post('/', middle1, async (req, res) => {
  try {
    const { name, email, phone, role } = req.body;

    const postquery = `
      INSERT INTO users (name, email, phone, role)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;

    const result = await pool.query(postquery, [
      name,
      email,
      phone,
      role || 'user'
    ]);

    res.status(201).json({
      message: "User inserted successfully",
      data: result.rows[0]
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/',async(req,res)=>{
  try{
    const data = ` select * from users`;

    const resultall = await pool.query(data) 

    res.status(200)
    .json({
      columns:resultall.rowCount,
      rows:resultall.rows
    })

  }catch(error){
    res.status(500).json({Error:error.message})
  }

})

router.put('/:id',async(req,res)=>{
  try{
    const{id} = req.params 
    const {name} = req.body
    const updatequery = `update users 
    set name=$1
    where id=$2
    returning *
    `;
    const update = await pool.query(updatequery,[name,id])
    res.status(200).json({
      data:"sucessfully updated",
      updated:update.rows
    })
  }catch(error){
    res.status(500).json({Error:error.message})
  }
})
  

router.delete('/:id',async(req,res)=>{
  try{
    const {id} = req.params
    const delquery = ` Delete from users
    where id=$1
    `;
    const result=await pool.query(delquery,[id])

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({Message:"deleted sucessfully"})
  }catch(error){
    res.status(501).json({Error:error.message})
  }

})

module.exports = router;
