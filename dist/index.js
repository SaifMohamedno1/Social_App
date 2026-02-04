"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const db_connection_1 = require("./DB/db.connection");
const app = (0, express_1.default)();
//import * as controllers from './controllers';
(0, db_connection_1.dbconnection)();
//app.use('/api/auth', controllers.authController);
//app.use('/api/users', controllers.profileController);
//app.use('/api/posts', controllers.postController);
//app.use('/api/comments', controllers.commentController);
//app.use('/api/reacts', controllers.reactController);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
