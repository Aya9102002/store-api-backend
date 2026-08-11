import { Application, Request, Response } from "express";
import UserModel, { CreateUser } from "../models/user";
import verifyAuthToken from "../middleware/verifyAuthToken";
import jwt from "jsonwebtoken";

const user = new UserModel();

type Params = {
    id: string
};

type Body = {
    password:string;
}


const index = async(req: Request, res:Response)=>{

    try{
        const users = await user.index();
        res.json(users);

    }catch(err){

        res.status(500).json({error:err});

    }

}

const show = async (req:Request<Params>, res:Response)=>{

try{
    const id = req.params.id;
    const showUser = await user.show(Number(id));
    res.json(showUser);
    }catch(err){
        res.status(500).json({error: err});
    }


}

const create = async (req:Request<unknown, unknown, CreateUser>, res: Response)=>{
    try{
        const userInfo: CreateUser = req.body;
        const newUser = await user.create(userInfo);
        const token = jwt.sign({id: newUser.id, username: newUser.firstname}, process.env.TOKEN_SECRET as string);
        res.status(201).json({user:newUser, token});

    }catch(err){
     res.status(500).json({error: err});
    }
}

const removeUser = async (req:Request<Params>, res: Response)=>{
    try{
        const userId = req.params.id;
        const removedUser = await user.removeUser(Number(userId));
        res.json(removedUser);

    }catch(err){
     res.status(500).json({error: err});
    }
}

const changePassword = async (req: Request<Params,unknown,Body>, res: Response)=>{
    try{
        const userId = req.params.id;
        const password = req.body.password;
        const updatePass = await user.changePassword(Number(userId), password);
        res.json(updatePass);

    }catch(err){
     res.status(500).json({error: err});
    } 
}



const userRoutes = (app: Application)=>{
    app.get("/user",verifyAuthToken, index);
    app.get("/user/:id",verifyAuthToken, show);
    app.post("/user", create);
    app.delete("/delete/user/:id", verifyAuthToken, removeUser);
    app.patch("/update/user/:id", verifyAuthToken, changePassword);
};

export default userRoutes;