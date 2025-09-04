import { Router } from "express";
import multer from "multer";
import analyzeImage from "../Controlers/ai.controlers.js";

const route = Router();

const storage = multer.memoryStorage();

const upload = multer({storage})

route.post('/image/analyze',upload.single('image'), analyzeImage)

export default route;