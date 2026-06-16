"use client"

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

export default function EditStudent({ params }) {
    const { id } = useParams();
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        course: "",
        college: ""
    });


    useEffect(() => {
        axios.get(`http://localhost:3300/student/${id}`)
            .then((res) => setFormData(res.data.data[0]))
    }, [id])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(
                `http://localhost:3300/student/${id}/`,
                formData
            );

            alert("Student updated successfully");
            router.push("/student");
        }
        catch (error) {
            console.log(error);
        }
    }

    // console.log(student);
    return (
        <div className="container">
            <div className="form-card">
                <h3>Edit Student</h3>

                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="name">Student Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="course">Student Course</label>
                        <input
                            type="text"
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="college">Student College</label>
                        <input
                            type="text"
                            name="college"
                            value={formData.college}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn">
                        Update Student
                    </button>
                </form>
            </div>
        </div>
    )
}