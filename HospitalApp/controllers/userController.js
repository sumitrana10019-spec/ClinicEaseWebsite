import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import JWT from "jsonwebtoken";
import appointmentModel from "../models/appointmentsModel.js";
import doctorModel from "../models/doctorModel.js";

export const userRegister = async(req, res) => {
    try{
        const {name,email,password} = req.body
        //validation
        if(!name || !email || !password){
            return res.status(400).send({
                success:false,
                message:'Please Provid All Fields',
            });
        }

        //hashing
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        const userData = {name,email,password:hashedPassword};
        //save user
        const newUser = new userModel(userData)
        const user = await newUser.save();
        res.status(201).send({
            success:true,
            message:'Register Successfully',
            user,
        });

    } catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Something Went Wrong',
            error,
        });
    }
};

//login
export const userLogin = async(req, res) =>{
    try{
        const {email,password} = req.body;
        //validation
        if(!email || !password){
            return res.status(400).send({
                success:false,
                message:"Please Add Email or Password",
            });
        }

        //find user
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(404).send({
                success:false,
                message:"User not found",
            })
        }

        //match password
        const isMatch = await bcrypt.compare(password,user?.password)
        if(!isMatch){
            return res.status(402).send({
                success:false,
                message:"Invalid Credential"
            })
        }

        //token
        const token = JWT.sign({id:user?._id}, process.env.JWT_SECRET, {expiresIn:'7d'})

        user.password = undefined;
            res.status(200).send({
            success:true,
            message:"Login Successfully",
            token,
            user,
        });


    } catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Something Went Wrong',
            error,
        });
    }
}

//update user details
export const updateUser = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            return res.status(404).send({
                success:false,
                message:"Usaer ID Not Found",
            })
        }
        const {name,phone,dob,image,gender,address} = req.body
        const photoToBase64 = req.file && req.file.buffer.toString('base64')
        const user = await userModel.findByIdAndUpdate(
        id, 
        {
            $set:{name,dob,address,phone,gender,image:photoToBase64}
        },{returnOriginal:false}
    );
        res.status(200).send({
            success:true,
            message:"Profile updated successfully",
            user
        })

    } catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Something Went Wrong in Update User API',
            error,
        });
    }
}

//reset password
export const updatePassword = async (req,res) =>{
    try{

    //user id
    const {id} = req.params
    if(!id){
        return res.status(404).send({
            success:false,
            message:"User Id not found"
        })
    }
    //req.body
    const {oldPassword,newPassword} = req.body
    if(!oldPassword || !newPassword){
        return res.status(500).send({
            success:false,
            message:"Please provide old and new password",

        })
    }
    //find user
    const user = await userModel.findById(id)
    if(!user){
        return res.status(402).send({
            success:false,
            message:"User Not Found"
        })
    }
    //check old password
    const isMatch = await bcrypt.compare(oldPassword, user?.password)
    if(!isMatch){
        return res.status(401).send({
            success:false,
            message:"Incorrect Old Password"
        })
    }
    //hashing
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(newPassword,salt)

    //update
    user.password = hashedPassword
    await user.save()

    res.status(200).send({
        success:true,
        message:"Password Updated Successfully"
    })

    } catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in Update Password Api",
            error
        })
    }
}

//get all users
export const getAllUsers = async (req,res) =>{
    try{
        const users = await userModel.find({})
        res.status(200).send({
            success:true,
            message:"All Users",
            totalCount:users.length,
            users
        })
    }catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in Get All Users Api",
            error
        })
    }
}

//get user details and appointment details
export const getUserDetails = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            return res(400).send({
                success:false,
                message:"Please Provide User Id"
            })
        }
        const user = await userModel.findById(id)
         if(!user){
            return res(400).send({
                success:false,
                message:"No user found with this id"
            })
        }
        //find appointments
        const appointments = await appointmentModel.find({userId:user?._id})
        res.status(200).send({
            success:true,
            message:"Details Fetched Successfully",
            user,
            appointments,
        })
        
    }catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in Get User Details Api",
            error
        })
    }

}

//get Stats
export const getStats = async (req,res) =>{
    try{
        const users = await userModel.find({})
        const doctors = await doctorModel.find({})
        const appointments = await appointmentModel.aggregate([
            {$group:{_id:null,totalEarning:{$sum:{$toDouble:'$amount'}}}}
        ])
        const total = appointments.length > 0 ? appointments[0].totalEarning:0
        res.status(200).send({
            success:true,
            message:"All Stats",
            stats:{
                totalUsers:users.length,
                totalDoctors:doctors.length,
                earnings:total,
                  }
            
        
        })
    }catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in Stats Api",
            error
        })
    }
}

//get login user
export const getLoginUser = async (req,res) =>{
    try{
        const {id} = req.params
        if(!id){
            res.status(404).send({
                success:false,
                message:"Please provide user id"
            })
        }
        const user = await userModel.findById(id)
         if(!user){
            res.status(404).send({
                success:false,
                message:"User Not Found"
            })
        }
        res.status(200).send({
            success:true,
            message:"Login User Detail",
            user
        })
    }catch (error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in Get All Users Api",
            error
        })
    }
}