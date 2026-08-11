
import { Request, Response, Application } from "express"
import ProductModel, { CreateProduct } from "../models/product"
import verifyAuthToken from "../middleware/verifyAuthToken";



type Params = {
  id: string;
};

type Query = {
    category: string;

};
const product = new ProductModel();


const index = async(req:Request, res:Response)=>{
    try{

        const products = await product.index();
        res.json(products);

    }catch(err){

         res.status(500).json({error: err});

    }
}

const show = async(req: Request<Params>, res:Response)=>{
    try{

        const id = req.params.id;
        const item = await product.show(Number(id));
        res.json(item);
    }catch(err){
        res.status(500).json({error: err});
    }
}


const create = async (req:Request<unknown, unknown, CreateProduct>, res:Response)=>{
    try{
        const data:CreateProduct = req.body;
        const newProduct = await product.create(data);
        res.status(201).json(newProduct);
        

    }catch(err){
    res.status(500).json({error: err});
    }
}

const getProductByCategory =async(req:Request<unknown, unknown, unknown, Query >, res:Response)=>{
    try{
        const category = req.query.category;
        const products = await product.getProductByCategory(category);
        res.json(products);


    }catch(err){
        res.status(500).json({error: err});

    }
}


const productRoutes = (app: Application) =>{
    app.get("/product", index);
    app.get("/product/:id", show);
    app.get("/category/product/:category", getProductByCategory);
    app.post("/product", verifyAuthToken, create);
}

export default productRoutes;