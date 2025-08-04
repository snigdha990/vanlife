import React, { useEffect ,useState} from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
export default function VansDetail(){
    const [van,setVan]=useState(null);
    const {id}=useParams();
    useEffect(()=>{
       fetch(`/api/vans/${id}`)
       .then(res=>res.json())
       .then(data=>setVan(data.vans));
    },[id])
    
    function handleRent() {
    toast.success("You have rented this van!");
    }
    return(
        <div className="van-detail-container">
            {van? (
                <div className="van-details">
                     <img src={van.imageUrl} />
                     <i className={`van-type ${van.type} selected`}>{van.type}</i>
                     <h2>{van.name}</h2>
                    <p className="van-price"><span>${van.price}</span>/day</p>
                    <p>{van.description}</p>
                    <button className="link-button" onClick={handleRent}>Rent this van</button>
                </div>
            ) : <h2>Loading...</h2>}
        </div>
    )
 }
