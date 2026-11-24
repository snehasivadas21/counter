import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export function AppProvider({ children }){
    const [user, setUser] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        fetch("https://typicode.com")
        .then((res)=>res.json())
        .then((data)=>{
            setTasks(data);
            setLoading(false);
        })
        .catch(()=>setLoading(false));
    },[])

    const login = (username) => setUser({name:username});
    const logout = () => setUser(null);

    return (
        <AppContext.Provider value={{user,login,logout,tasks,loading}}>
            {children}
        </AppContext.Provider>
    )
}