import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../Api/Api";

//get all appointments
export const getAllAppointments = createAsyncThunk(
    "appointment/getAllAppointments",
    async (_,thunkApi) =>{
        try{
            const res = await API.get("/appointment/get-all");
            return res.data;

        } catch(error){
            const message = error?.response?.data?.message || error.message || 'get all appointments error';
            return thunkApi.rejectWithValue(message);
        }
    }
)

//get appointment details
export const getAppointmentDetails = createAsyncThunk(
    "appointment/getAppointmentDetails",
    async (id,thunkApi) =>{
        try{
            const res = await API.get(`/appointment/get-details/${id}`)
            return res.data

        } catch(error){
            const message = error?.response?.data?.message || error.message || 'get appointment details error';
            return thunkApi.rejectWithValue(message)
        }
    }
)

//update appointment status

export const updateAppointmentStatus = createAsyncThunk(
    "appointment/updateAppointmentStatus",
    async ({id,appointmentStatus},thunkApi) =>{
        try{
            const res = await API.patch(`/appointment/update-status/${id}`,{appointmentStatus});
            return res.data;

        } catch(error){
            const message = error?.response?.data?.message || error.message || 'update appointment status error';
            return thunkApi.rejectWithValue(message);
        }
    }
)
