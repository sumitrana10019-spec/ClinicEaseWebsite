import express from "express";
import { isAdmin, userAuth } from "../middlewares/authMiddlewares.js";
import upload from "../middlewares/multer.js";
import { addDoctor, deleteDoctor, getAlldoctor, getDoctorDetails, updateAvailableStatus, updateDoctor } from "../controllers/doctorController.js";

const router = express.Router();

//add doctor || POST
router.post("/add", userAuth, isAdmin, upload.single("image"), addDoctor);

//get all doctors || GET
router.get("/get-all",getAlldoctor);

//get single doctor details || GET
router.get("/get-details/:id",getDoctorDetails);

//update doctor || PATCH
router.patch("/update/:id", userAuth, isAdmin, upload.single("image"), updateDoctor);

//delete doctor || DELETE
router.delete("/delete/:id", userAuth, isAdmin, deleteDoctor);

//available status || PATCH
router.patch("/update-status/:id", userAuth, isAdmin, updateAvailableStatus);


export default router;