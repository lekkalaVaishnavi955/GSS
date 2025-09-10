import React from 'react'
import proflie from "../assets/react.svg"
import style from "./profile.module.css";
const Profile = () => {

    return (
        <div >
            <div className={style.card}>
                <h3>L VAISHNAVI</h3>
                <img src={proflie} width="300px" alt="profile" />
                <p>I am Computer Science Graduate in 2025.</p>
            </div>
        </div>
    )
}

export default Profile
