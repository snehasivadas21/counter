import { useState, useContext } from "react";
import {useNavigate} from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function Login() {
    const [name, setName] = useState("");
    const {login} = useContext(AppContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        login(name);
        navigate("/dashboard");
    }

    return (
        <>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)} />
            <button type="submit">Enter Dashboard</button>
        </form>
        </>
    )
}