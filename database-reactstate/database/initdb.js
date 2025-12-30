const pool = require('./db')

const initdb = async() =>{
    try{
        const query = ` create table if not exists users(
        id serial primary key,
        name varchar(50) not null,
        email varchar(50) not null,
        Phone varchar(50) not null,
        role varchar(50) default 'user'
        )`;

        await pool.query(query)
        console.log("Table created sucessfully")
    }catch(err){
        console.log(err,"Failed to create table")
    }

}

module.exports=initdb;