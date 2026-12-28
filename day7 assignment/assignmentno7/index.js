const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

const db=mysql.createPool({
    host:process.env.DB_HOST,
        port:process.env.DB_PORT || 3306,
        user:process.env.DB_USER,
        password:process.env.DB_PASSWORD,
        database:process.env.DB_DATABASE,
        connectionLimit:10,

})
//1
async function getAllUsers()
{
    try{
        const [rows]=await db.execute("select * from users")
        return rows
    }
    catch(err)
    {
        console.log("ERROR:",err)
    }
}
//2
async function getUserById(userId)
{
    try{
        const sql="select * from users where user_id=?"
        const [rows]=await db.execute(sql,[userId])
        return rows
    }
    catch(err)
    {
        console.log("ERROR:", err)
    }

}
//3
async function getUserByEmail(email)
{
    try{
        const sql="select * from users where email=?"
        const[rows]=await db.execute(sql,[email])
        return rows
    }
    catch(err){
        console.log("ERROR:", err)
    }
}
//4
async function createUser(name, email, password, phone,designation, role)
{
    try{
        const sql="insert into users (name, email, password, phone,designation, role) values (?,?,?,?,?,?)"
        const values=[name, email, password, phone,designation, role]
        const [rows]=await db.execute(sql,values)
        return rows.insertId
    }
    catch(err){
        console.log("ERROR:",err)
    }
}
//5
async function updateUser(userId, name, phone, designation)
{
    try{
        const sql="update users set name=?,phone=?,designation=? where user_id=?"
        const values=[name, phone, designation, userId]
        const[rows]=await db.execute(sql,values)
        return rows.affectedRows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}
//6
async function updateUserStatus(userId, status)
{
    try{
        const sql="update users set status=? where user_id=?"
        const values=[status,userId]
        const[rows]=await db.execute(sql,values)
        return rows.affectedRows
    }
    catch(err){
        console.log("ERROR:",error)
    }
}
//7
async function deleteUser(userId){
    try{
    const sql="delete from users where user_id=?"
    const values=[userId]
    const[rows]=await db.execute(sql,values)
    return rows.affectedRows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}
async function main()
{
    try{
        //1
        //const users=await getAllUsers() 
        //console.log(users)
        //2
        //const users=await getUserById(1)
        //console.log(users)
        //3
        //const users=await getUserByEmail("karan@gmail.com")
        //console.log(users)
        //4
        //const users=await createUser("riya", "riya@gmail.com", "riya@123", "1231231234","MERN intern", "Teacher")
        //console.log(users)
        //5
        //const users=await updateUser(7,"alaveerajamadar","1231230001","Intern")
        //console.log(users)
        //6
        //const users=await updateUserStatus(8, "Rejected")
        //console.log(users)
        //7
        //const users=await deleteUser(8)
        //console.log(users)
    }
    catch(err)
    {
        console.log("ERROR: ",err)
    }
    finally{
        await db.end()
    }
}

main()