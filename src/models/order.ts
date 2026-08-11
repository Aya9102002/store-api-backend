import client from "../database";

type Order = {
    id:number,
    user_id:number,
    status:string,
};


class OrderModel{




   async currentOrderByUser(id : number):Promise<Order[]>{
    try{

        const sql = "SELECT * FROM orders WHERE user_id = $1 AND status = 'active'";
        const result =await client.query(sql,[id]);
        return result.rows;


    }catch(err){
        throw new Error(`Error viewing product: ${err}`);
    }
   }
   //Completed Orders by user (args: user id)[token required]

   async getCompletedOrders(id: number):Promise<Order[]>{
    try{
        const sql = "SELECT * FROM orders WHERE user_id =$1 AND status = 'complete'";
        const result = await client.query(sql , [id]);
        return result.rows;

    }catch(err){
        throw new Error(`Error viewing product: ${err}`);
    }
   }


}

export default OrderModel;

