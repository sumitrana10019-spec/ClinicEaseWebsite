import React, { useEffect } from 'react';
import './AllDoctors.css';
import AllDoctorsData from './DoctorsData.json'
import { NavLink } from 'react-router';
import { useDispatch,useSelector } from 'react-redux';
import {getAllDoctors} from "../../redux/actions/doctorActions"

const AllDoctors = () => {

const dispatch = useDispatch()
useEffect(()=>{
    dispatch(getAllDoctors())
},[dispatch])

const {doctors} = useSelector(state => state.doctor)


  return (
    <>
    
    <div className="container doc-container">
        <h4 className="text-center text-success mt-3">
            Select a Doctor and book an appointment now!
        </h4>
        <div className="d-flex flex-wrap">
        {doctors?.map(d =>(
                <div className="card m-4" key={d._id} style={{width:"15rem"}}>
                    <NavLink to={`/doctors/${d._id}`}>
                    <img src={`data:image/jpeg;base64,${d?.image}`}
                    alt="pictue" 
                    width={150} 
                    height={150} 
                    className="card-image-top" />
                    <div className="card-body">
                        <h6>{d.name}</h6>
                        <p>{d.degree}</p>
                    </div>
                    <div className="card-footer">
                        <p> <i className={d.icon}></i>{d.speciality}</p>
                    </div>
                    </NavLink>
                </div>
            ))
        }
        </div>

    </div>
    </>
  );
}

export default AllDoctors;