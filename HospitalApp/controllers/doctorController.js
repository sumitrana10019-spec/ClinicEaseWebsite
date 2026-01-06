import doctorModel from "../models/doctorModel.js";


//add doctor
export const addDoctor = async (req,res) =>{
    try{
        const {name,email,degree,fees,about,gender,phone,address,image,speciality,experience,dob} = req.body
        if(!name || !email || !degree || !fees || !about || !gender || !phone || !address || !speciality || !experience){
            return res.status(500).send({
                success:false,
                messege:"Please provide All Field"
            })
        }
        const photoToBase64 = req.file && req.file.buffer.toString('base64')
        const doctorData = {name,email,degree,fees,about,gender,phone,address,image:photoToBase64,speciality,experience,dob}
        const doctor = new doctorModel(doctorData)
        await doctor.save()

        res.status(201).send({
            success:true,
            message:"Doctor Created"
        })


    } catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error In Add doctor Api",
            error
        })
    }
}

//Get all doctor
export const getAlldoctor = async (req,res) =>{
    try{
        const doctors = await doctorModel.find({})
        res.status(200).send({
            success:true,
            messege:"All Doctors List",
            totalCount:doctors.length,
            doctors
        })

    }catch (error){
         console.log(error)
        res.status(500).send({
            success:false,
            message:"Error In Get All doctor Api",
            error
        })

    }
}

//get single doctor detail

export const getDoctorDetails = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please Add Doctor Id"
            })
        }
        //find doc
        const doctor = await doctorModel.findById(id)
        if(!doctor){
            return res.status(404).send({
                success:false,
                message:"Doctor id Not Found"
            })

        }
        res.status(200).send({
            success:true,
            message:"Details Fetched Successfully",
            doctor
        })

    } catch (error){
         console.log(error)
        res.status(500).send({
            success:false,
            message:"Error In Get Doctor Details Api",
            error
        })

    }
}

//update doctor
export const updateDoctor = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please Add Doctor Id"
            })
        }

        const data = req.body
        const photoToBase64 = req.file && req.file.buffer.toString('base64');
        const doctor = await doctorModel.findByIdAndUpdate(id,
            {$set:data},
            {returnOriginal:false})
            res.status(200).send({
                success:true,
                message:"Doctor Details Updated",
                doctor
            })


    } catch (error){
         console.log(error)
        res.status(500).send({
            success:false,
            message:"Error In Update Doctor Api",
            error
        })

    }
}

//delete doctor
export const deleteDoctor = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please Add Doctor Id"
            })
        }
        await doctorModel.findByIdAndDelete(id)
        res.status(200).send({
            success:true,
            messege:"Doctor Has Been Deleted"
        })

    } catch (error){
         console.log(error)
        res.status(500).send({
            success:false,
            message:"Error In Delete Doctor Api",
            error
        })

    }
}

//update available status
export const updateAvailableStatus = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Please Add Doctor Id"
            })
        }
        const {availableStatus} = req.body
        if(!availableStatus){
            return res.status(404).send({
                success:false,
                message:"Please Provide Available status"
            })
        }
        const doctor = await doctorModel.findByIdAndUpdate(id,
            {$set:{available:availableStatus}},
            {returnOriginal:false}
        )
        res.status(200).send({
            success:true,
            message:"Doctor Availability Status Has Been Updated"
        })

    }  catch (error){
         console.log(error)
        res.status(500).send({
            success:false,
            message:"Error In Update Available Doctor Api",
            error
        })

    }
}