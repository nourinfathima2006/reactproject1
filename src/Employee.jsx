import React, { useState } from 'react';
import './Employee.css';

function Employee() {

    const [empid, setEmpid] = useState('');
    const [name, setName] = useState('');
    const [salary, setSalary] = useState('');
    const [gender, setGender] = useState('Male');

    const handleSubmit = (e) => {
        e.preventDefault();

        alert(
            "Employee Details\n" +
            "ID: " + empid + "\n" +
            "Name: " + name + "\n" +
            "Salary: " + salary + "\n" +
            "Gender: " + gender
        );
    };

    return (
        <div className="page">

            <div className="employee-card">

                <h1>Employee Details</h1>
                <p className="subtitle">
                    Enter your employee information
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Employee ID</label>
                        <input
                            type="text"
                            placeholder="Enter Employee ID"
                            value={empid}
                            onChange={(e) => setEmpid(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Employee Name</label>
                        <input
                            type="text"
                            placeholder="Enter Employee Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Salary</label>
                        <input
                            type="number"
                            placeholder="Enter Salary"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                            required
                        />
                    </div>

                    <fieldset className="gender-box">
                        <legend>Gender</legend>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={gender === "Male"}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Male
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={gender === "Female"}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Female
                        </label>

                    </fieldset>

                    <button type="submit">
                        Submit Details
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Employee;