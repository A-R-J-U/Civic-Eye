import { Router } from "express";
import { RegisterComplaint } from "../Controllers/UserController.js";
import {upload} from '../Middleware/Upload.js';

const UserRouter = Router();

UserRouter.post('/complaint',upload.single('image_file'),RegisterComplaint);

export default UserRouter;