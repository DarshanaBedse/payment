import axios from "axios";
import { useEffect, useState } from "react"

export const Appbar = () => {
    const [user, setUser] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");

        if(!token)
            return;

        axios.get("http://localhost:3000/api/v1/user/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                setUser(response.data)
            })
    }, []);

    let initials = "";
    if (user) {
        const firstInitial = user.firstName[0];
        const lastInitial = user.lastName[0];
        initials = (firstInitial + lastInitial).toUpperCase();
    }

    return <div className="shadow h-14 flex justify-between">
        <div className="flex flex-col justify-center h-full ml-4">
            PaymentHub
        </div>
        <div className="flex">
            <div className="flex flex-col justify-center h-full mr-4">
                Hello
            </div>
            <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
                <div className="flex flex-col justify-center h-full text-xl">
                    {initials || "?"}
                </div>
            </div>
        </div>
    </div>
}