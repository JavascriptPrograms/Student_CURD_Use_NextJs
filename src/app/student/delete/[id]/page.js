"use client"

import { useParams, useRouter } from "next/navigation";
import axios from "axios";

export default function deleteStudent() {
    const { id } = useParams();
    const router = useRouter();


    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:3300/student/${id}`);

            alert("Student deleted successfully");
            router.push("/student");
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div className="delete-container">
            <div className="delete-card">
                <h3>Are you sure you want to delete student id:{id}?</h3>

                <div className="btn-group">
                    <button className="delete-btn" onClick={handleDelete}>
                        Yes, Delete
                    </button>

                    <button
                        className="cancel-btn"
                        onClick={() => router.push("/student")}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}