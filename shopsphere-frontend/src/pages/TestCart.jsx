import { useEffect } from "react";
import api from "../api/axiosConfig";

function TestCart() {

    useEffect(() => {

        api.get("/cart")
            .then(res => {
                console.log(res.data);
            })
            .catch(err => {
                console.error(err);
            });

    }, []);

    return <h2>Check Browser Console</h2>;
}

export default TestCart;