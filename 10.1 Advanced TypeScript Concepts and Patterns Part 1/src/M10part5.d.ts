
//  module augmentation
//adding a custom function import "express" ;

declare module "express"{
    export interface Request{
        useID?: string;
    }
} 

// 3 parameters = middlewares-- google it 
// app.use((req,res,next)=>{ req.userID = "abc"})