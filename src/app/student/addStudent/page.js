"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AddStudent() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        course: "",
        college: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(formData);

        try {
            const res = await axios.post(
                "http://localhost:3300/addStudent",
                formData
            );

            console.log(res.data);

            alert("Student added successfully");
            router.push("/student");
        } catch (error) {
            console.error(error.response?.data);
            console.error(error.message);
        }
    };
    return (
        <div className="student-form-container">
            <div className="student-form-card">
                <h3>Add Student</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Student Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter student name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="course">Student Course</label>
                        <input
                            type="text"
                            name="course"
                            placeholder="Enter course name"
                            value={formData.course}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="college">Student College</label>
                        <input
                            type="text"
                            name="college"
                            placeholder="Enter college name"
                            value={formData.college}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn">
                        Add Student
                    </button>
                </form>
            </div>
        </div>
    )
}