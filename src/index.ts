import 'dotenv/config'
import express from "express";
import { dbconnection } from './DB/db.connection';
const app=express ();
//import * as controllers from './controllers';

dbconnection();

//app.use('/api/auth', controllers.authController);
//app.use('/api/users', controllers.profileController);
//app.use('/api/posts', controllers.postController);
//app.use('/api/comments', controllers.commentController);
//app.use('/api/reacts', controllers.reactController);

const PORT=process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`);
});
