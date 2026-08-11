import client from "../database";

   //Top 5 most popular products 

    type Product ={
        name:string,
        quantity:number
        

    };



class DashboardService{

   async getTopFive():Promise<Product[]>{

    try{
        const sql = `SELECT products.name As name, SUM(order_product.quantity) AS quantity
        FROM products 
        INNER JOIN order_product ON order_product.product_id = products.id
        GROUP BY products.id, products.name
        ORDER BY quantity DESC
        LIMIT 5;
        `;
        const result =  await client.query(sql);
        console.log(result);
        return result.rows;

    }catch(err){
            console.log("SERVICE ERROR:", err);

        throw new Error(`Error in getting top products: ${err}`);
    }


   }

}

   export default DashboardService;