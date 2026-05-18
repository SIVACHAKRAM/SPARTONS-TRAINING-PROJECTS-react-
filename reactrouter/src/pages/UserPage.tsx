import axios from "axios";

import { useEffect, useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import './PageStyles.css';

// 1. Fixed the field name to 'username' to match API response
interface User {
    id: number;
    name: string;
    username: string; // Changed from userName
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: { lat: string; lng: string; };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

const UserPages = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        try{
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => {
                setUser(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching user:", err);
                setError(true);
                setLoading(false);
            });
        } catch (err){
            setError(true);
            setLoading(false);
        }
         }, [id]);

    if (loading) 
        return <div className="page-Container">
            <h2>Loading</h2>
            </div>;
    if (error || !user) 
        return <div className="page-Container">
            <h2>User not found</h2>
            <button className="button class"></button> 
            </div>;

    return (
        <div className="page-container">
            <h2>User Profile</h2>
            <div className="content-section">
                <div className="user-card">
                    <h3>{user.name}</h3>
                    {/* Fixed to match the lowercase 'username' from API */}
                    <p><strong>Username:</strong> {user.username}</p> 
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
                    <p><strong>Company:</strong> {user.company.name}</p>
                    <button onClick={() => navigate(-1)} className="primary-btn">
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UserPages;