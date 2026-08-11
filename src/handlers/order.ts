import { Response, Request, Application } from "express";
import OrderModel from "../models/order";
import verifyAuthToken from "../middleware/verifyAuthToken";


const order = new OrderModel();

type Params = {
  user_id: string;
};

const currentOrderByUser = async(req:Request<Params>, res:Response)=> {
try{
    const id = Number(req.params.user_id);
    const orders = await order.currentOrderByUser(id);
    res.json(orders);
}catch(err){
    res.status(500).json({error: err});
}


}

const getCompletedOrders = async(req:Request<Params>, res: Response)=>{
    try{
        const id = Number(req.params.user_id);
        const orders = await order.getCompletedOrders(id);
        res.json(orders);

    }catch(err){
    res.status(500).json({error: err});

    }
}


const orderRoutes = (app:Application)=>{
    app.get("/order/:user_id", verifyAuthToken, currentOrderByUser);
    app.get("/order/completed/:user_id", verifyAuthToken, getCompletedOrders);

}

export default orderRoutes;