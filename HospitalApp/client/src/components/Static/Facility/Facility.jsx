import React from 'react';
import './Facility.css';
import FacilityData from './FacilityData.json'
import { Link } from 'react-router';

const Facility = () => {
  return (
    <>
    <h1 className="FacilityHeading">Facilities</h1>
    <div className="facility-container">
        
          {FacilityData.map((d,i) =>(
            <Link to="/doctors" style={{textDecoration:"none",color:"inherit"}}>
            <div className="card" key={i}>
              
                <i className={`${d.icon} card-img-top`}></i>
                
                <div className="card-body">
                    <h5 className="card-title">{d.title}</h5>
                </div>
            </div>
            </Link>
           
        ) 
        
        )}
        
    </div>

    </>
  )
}

export default Facility;