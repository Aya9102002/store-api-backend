import client from "../database";
import bcrypt from "bcrypt";


type User ={
    id: number,
    firstname:string,
    lastName: string,
    password:string
};

export type CreateUser={
    firstname:string,
    lastname: string,
    password:string    
};

export type UserResponse ={
    id: number,
    firstname:string,
    lastname: string,
};

const pepper = process.env.BCRYPT_PASSWORD as string;
const saltRounds = Number(process.env.SALT_ROUNDS);

class UserModel{


   async index():Promise<User[]>{

    try
    {

    const sql = "SELECT * FROM users";
    const result = await client.query(sql);
    return result.rows;

    }catch(e){

        throw new Error(`Cannot get users: ${e}`);

    }

    }


   async show(id : number):Promise<User>{
    try{

        const sql = "SELECT * FROM users WHERE id = $1";
        const result =await client.query(sql,[id]);
        return result.rows[0];


    }catch(err){
        throw Error(`Error viewing user: ${err}`);
    }
   }

   async create(data: CreateUser):Promise<UserResponse>{



    try{

    const hash = bcrypt.hashSync(data.password +pepper, Number(saltRounds));

    const userData = {
        ...data,
        password: hash
    };
    const keys = Object.keys(userData); 
    const values = Object.values(userData);


    const placeHolder = values.map((_,i)=>`$${i+1}`).join(", ");
        const sql = `
        INSERT INTO users
        (${keys.join(", ")})
        VALUES (${placeHolder})
         RETURNING id, firstname, lastname
        `;
        const result = await client.query(sql,values);
        return result.rows[0];


    }catch(err){
        throw new Error(`Error in adding user: ${err}`);
    }



   }

   async removeUser(id:number):Promise<UserResponse>{
    try{
        const sql = "DELETE FROM users WHERE id= $1 RETURNING id, firstname, lastname";
        const result = await client.query(sql, [id]);
        return result.rows[0];

    }catch(err){
        throw new Error(`Error in deleting user: ${err}`);

    }
   }

   async changePassword(id:number, password:string):Promise<UserResponse>{
    try{
        const sql = "UPDATE users SET password = $1 WHERE id = $2 RETURNING id, firstname, lastname";
        const hash = bcrypt.hashSync(password +pepper, Number(saltRounds));
        const result = await client.query(sql, [hash, id]);
        return result.rows[0];

    }catch(err){
        throw new Error(`Error in updating password: ${err}`);

    }
   }




}

export default UserModel;

