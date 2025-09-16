import React, { useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
    const navigate = useNavigate();

    const nameRef = useRef();
    const mobileRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const sicRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const userData = {
            name: nameRef.current.value,
            mobile: mobileRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            sic: sicRef.current.value,
        };
        console.log('User Data:', userData);

        try {
            let res = await axios.post('http://localhost:8009/users/add', userData);
            if (res.data.exists) {
                alert('User already exists with this email!');
                return;
            }
            if (res.status === 201) {
                // alert('User registered successfully!');
                nameRef.current.value = '';
                mobileRef.current.value = '';
                emailRef.current.value = '';
                passwordRef.current.value = '';
                sicRef.current.value = '';
                navigate('/login'); 
            }
        } catch (err) {
            console.error('Error registering user:', err);
            alert('Error registering user. Please try again.');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-black to-indigo-600">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            id="name"
                            ref={nameRef}
                            required
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile</label>
                        <input
                            type="tel"
                            id="mobile"
                            ref={mobileRef}
                            required
                            pattern="[0-9]{10}"
                            title="Enter a valid 10-digit mobile number"
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            ref={emailRef}
                            required
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            id="password"
                            ref={passwordRef}
                            required
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="sic" className="block text-sm font-medium text-gray-700">SIC</label>
                        <input
                            type="text"
                            id="sic"
                            ref={sicRef}
                            required
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
