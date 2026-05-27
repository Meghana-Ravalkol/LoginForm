import React, { useState } from "react";
import './Login.css';

function Login() {
    var name1 = "Meghana";
    var password1 = "1234";
    const [name, setName] = useState('');
    const [pass, setPassword] = useState('');
    function handler(e) {
        e.preventDefault();
        if(name==name1 && pass==password1){
            alert("Successful login")
        }else{
            alert("Invalid credentials")
        }
    }

    return (
        <div className="main">
            <h1>Login</h1>
            <form onSubmit={handler}>
                <label>Name: </label>
                <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} required/>
                <label>Password: </label>
                <input type="password" name="password" value={pass} onChange={(e) => setPassword(e.target.value)} required/>
                <input type="submit" id="btn" value="Submit"/>
            </form>
        </div>
    );
}

export default Login;