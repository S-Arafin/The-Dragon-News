import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import usericon from "../assets/user.png"
import { AuthContext } from '../Provider/AuthProvider';

const Navbar = () => {
    const {user, logOut} = use(AuthContext);
    const handleLogout = ()=>{
        logOut().then(()=>{
            alert("Loged out successfully")
        })
    }
    return (
        <div className='flex flex-1 justify-between items-center'>
            <div className=''>{user&& user.email} </div>
            <div className='nav flex gap-3'>
                <NavLink to ="/">Home</NavLink>
                <NavLink to ="/about">About</NavLink>
                <NavLink to ="/career">Career</NavLink>
            </div>
            <div className='loginbtn flex gap-5'>
                <img src={usericon} alt="" />
                {
                    user? (<button onClick={handleLogout}>LogOut </button>) : (<Link to={"/auth/login"} className='btn btn-primary px-10'>Login</Link>)
                }
                
            </div>
        </div>
    );
};

export default Navbar;