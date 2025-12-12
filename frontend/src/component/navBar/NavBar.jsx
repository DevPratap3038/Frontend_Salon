import React, { useState } from 'react'
import "./navBar.css"
import { X, Menu } from 'lucide-react';

const NavBar = () => {
    const [signupshow, setSignupshow] = useState(false)
    const [signinshow, setSigninshow] = useState(false)
    const [isToggle, setIsToggle] = useState(false)
    return (
        <div >
            <div className='navBar'>
                <h1>Barber</h1>
                <div className='min-navBar'>
                    <div className='items'>
                        <a href="">About Us</a>
                        <a href="">Team</a>
                        <a href="">Price Plan</a>
                        <a href="">contect</a>
                    </div>
                    <button className='button'
                        onClick={() => {
                            setSignupshow(true)
                            setIsToggle(false)
                        }}
                    >Login/Sign Up</button>
                </div>
                <button className='menu-toggle'
                    onClick={() => {
                        setSignupshow(false)
                        setSigninshow(false)
                        setIsToggle(true)
                    }}
                >
                    <Menu />
                </button>

            </div>
            {
                signupshow &&
                <div className='login'>
                    <div className='login-container' >
                        <button className='skip-button'
                            onClick={() => setSignupshow(false)}
                        >
                            <X />
                        </button>


                        <div className='log-header'>
                            <h2 className='log-heading-h2'>Barber</h2>
                            <div className='log-heading-contaner'>
                                <p className='log-welcome'>welcome</p>
                                <p className='log-text'>Login for a seamless experience</p>
                            </div>
                        </div>
                        <form action="" className='form'>
                            <div className='log-phone-container'>
                                <input
                                    type="number"
                                    name="" id=""
                                    required
                                    maxlength="10"
                                    className='log-input-number' />
                                <label >Enter mobile number</label>
                            </div>
                            <div className='agreeTerm-box'>
                                <input type="checkbox" name="" id="" required />
                                <p>I Agree to Terms and Conditions</p>
                            </div>

                            <div>
                                <button className='button'>
                                    Get OTP
                                </button>
                            </div>

                        </form>
                        <div>
                            <button className='button-already'
                                onClick={() => {
                                    setSignupshow(false)
                                    setSigninshow(true)
                                }}
                            >
                                Already have account
                            </button>
                        </div>
                    </div>
                </div>
            }
            {
                signinshow &&
                <div className='login'>
                    <div className='login-container' >
                        <button className='skip-button'
                            onClick={() => setSigninshow(false)}
                        >
                            <X />
                        </button>


                        <div className='log-header'>
                            <h2 className='log-heading-h2'>Barber</h2>
                            <div className='log-heading-contaner'>
                                <p className='log-welcome'>welcome</p>
                                <p className='log-text'>Login for a seamless experience</p>
                            </div>
                        </div>
                        <form action="" className='form'>
                            <div className='log-phone-container'>
                                <input
                                    type="number"
                                    name="" id=""
                                    required
                                    maxlength="10" minlength="10"
                                    className='log-input-number' />
                                <label >Mobile number</label>
                            </div>
                            <div className='log-phone-container'>
                                <input
                                    type="password"
                                    name="" id=""
                                    required
                                    className='log-input-number' />
                                <label >Password</label>
                            </div>

                            <div>
                                <button className='button'>
                                    Log in
                                </button>
                            </div>

                        </form>
                        <div>
                            <button className='button-already'
                                onClick={() => {
                                    setSignupshow(true)
                                    setSigninshow(false)
                                }}
                            >
                                Don't have Account
                            </button>
                        </div>
                    </div>
                </div>
            }
            {
                isToggle &&
                <div className='toggleWindow'>
                        <button className='skip-button'
                            onClick={() => setIsToggle(false)}
                        >
                            <X />
                        </button>

                        <div className='mob-min-navBar'>
                        
                        <div className='items'>
                            <a href="">About Us</a>
                            <a href="">Team</a>
                            <a href="">Price Plan</a>
                            <a href="">contect</a>
                        </div>
                        <button className='button'
                            onClick={() => {
                                setSignupshow(true)
                                setIsToggle(false)
                            }}
                        >Login/Sign Up</button>
                    </div>
                    
                    
                </div>
            }
        </div>
    )
}

export default NavBar