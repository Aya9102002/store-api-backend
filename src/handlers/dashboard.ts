import { Request, Response, Application } from "express"
import DashboardService from "../services/dashboard";

const products = new DashboardService();


const getTopFive = async (req: Request, res:Response)=>{
    try{

        const topProducts = await products.getTopFive();
        res.json(topProducts);

        
        

    }catch(err){
        res.status(500).json({error: err});

    }
}


const dashboardRoutes = (app : Application)=>{
    app.get("/top-products",getTopFive);

}

export default dashboardRoutes
