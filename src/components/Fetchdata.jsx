import React, { useEffect, useState } from 'react'

const Fetchdata = () => {
    const [data, setData] = useState([]);
    const [load, setLoad] = useState(true);

    console.log(data);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users`)
            .then((res) => res.json())
            .then((json) => {
                setData(json);
                setLoad(false);
            });
    }, []);

    return (
        <>
            {load ? <p>Loading...</p> : (
                data.map((user) => (
                    <div>
                        <p>Username: {user.username}</p>
                        <p>Email: {user.email}</p>
                    </div>
                ))
            )}
        </>
    );
};

export default Fetchdata;