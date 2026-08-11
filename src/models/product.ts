import client from "../database";

export type Product = {
    id:number,
    name:string,
    price:number,
    category: string
};

export type CreateProduct= {
    name:string,
    price:number,
    category: string
};





class ProductModel{


   async index():Promise<Product[]>{

    try
    {

    const sql = "SELECT * FROM products";
    const result = await client.query(sql);
    return result.rows;

    }catch(e){

        throw new Error(`Cannot get products: ${e}`);

    }

    }


   async show(id : number):Promise<Product>{
    try{

        const sql = "SELECT * FROM products WHERE id = $1";
        const result =await client.query(sql,[id]);
        return result.rows[0];


    }catch(err){
        throw new Error(`Error viewing product: ${err}`);
    }
   }

   async create(data: CreateProduct):Promise<Product>{

    const keys = Object.keys(data); 
    const values = Object.values(data);

    const placeHolder = values.map((_,i)=>`$${i+1}`).join(", ");

    try{
        const sql = `
        INSERT INTO products
        (${keys.join(", ")})
        VALUES (${placeHolder})
         RETURNING *;
        `;
        const result = await client.query(sql,values);
        return result.rows[0];


    }catch(err){
        throw new Error(`Error in adding product: ${err}`);
    }



   }
//Products by category (args: product category)

async getProductByCategory(category:string):Promise<Product[]>{
    try{
        const sql ="SELECT * FROM products WHERE category = $1";
        const result = await client.query(sql, [category]);
        return result.rows;

    }catch(err){
        throw new Error(`Error in getting products: ${err}`);
    }
}






}

export default ProductModel;

