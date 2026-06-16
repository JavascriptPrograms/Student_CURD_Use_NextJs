"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";


export default function student() {
    const [student, setStudent] = useState([]);
    const [page, setPage] = useState(1);
    const router = useRouter();


    const getStudent = async (pageNo) => {
        try {
            const res = await axios.get(
                `http://localhost:3300/student?page=${pageNo}&limit=5`
            );

            setStudent(res.data.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getStudent(page);
    }, [page]);

    const handleEdit = (id) => {
        router.push(`/student/edit/${id}`);
    }



    const handleDelete = (id) => {
        router.push(`/student/delete/${id}`);
    }

    const handleAddStudent = () => {
        router.push(`/student/addStudent`);
    }

    return (
        <div>
            <div className="student-header">
                <h1 className="student-title">Student Page !!</h1>

                <button className="add-btn" onClick={handleAddStudent}>
                    + Add Student
                </button>
            </div>


            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>College</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {student.length > 0 ? (
                        student.map((element) => (
                            <tr key={element.id}>
                                <td>{element.id}</td>
                                <td>{element.name}</td>
                                <td>{element.course}</td>
                                <td>{element.college}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => handleEdit(element.id)}>Edit</button>
                                </td>
                                <td>
                                    <button className="delete-btn" onClick={() => handleDelete(element.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="no-data">
                                No Data Found
                            </td>
                        </tr>
                    )}

                </tbody>
            </table>
            <div className="pagination">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                >
                    Previous
                </button>

                <span className="page-number">
                    Page {page}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    )
}




