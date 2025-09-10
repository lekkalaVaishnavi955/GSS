import React from 'react'

const Product = ({name , price , image}) => {

    const cardStyle = {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
        backgroundColor: "#ccc",
        border: "1px solid white",
        borderRadius: "1rem",
        padding: "2rem",
        width: "350px",  
        textAlign: "center"
    }
    return (
        <div >
            <div style={cardStyle}>
                <h3>Name: {name}</h3>
                <img src={image} width="300px" alt="profile" />
                <p>Price is : {price}</p>
            </div>
        </div>
    )
}

export default Product