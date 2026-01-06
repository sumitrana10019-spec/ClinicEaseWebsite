import express from "express";
import { isAdmin, userAuth } from "../middlewares/authMiddlewares.js";
import { bookAppointment, cancelAppointment, getAllAppointments, getAppointmentDetails, getUserAppointmentDetails, getUserAppointments, updateAppointmentStatus } from "../controllers/appointmentsController.js";

const router = express.Router();

//create || POST
router.post("/create", userAuth, isAdmin, bookAppointment);

//get all appointments || GET
router.get("/get-all",userAuth, isAdmin, getAllAppointments);

//get details || GET
router.get("/get-details/:id",userAuth, isAdmin, getAppointmentDetails);

//update status || PATCH
router.patch("/update-status/:id",userAuth, isAdmin, updateAppointmentStatus);

//get all user appointments || GET
router.get("/get-user-appointments/:id",userAuth, getUserAppointments);

//get user appointment details || GET
router.get("/get-user-appointment-details/:id",userAuth, getUserAppointmentDetails);

//cancel user appointment || POST
router.post("/cancel/:id", userAuth, cancelAppointment);


export default router;