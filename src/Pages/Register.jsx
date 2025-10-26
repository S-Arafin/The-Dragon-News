import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Register = () => {
    const {createUser, setUser} = use(AuthContext)
    const handleRegister = (e)=>{
        e.preventDefault();
        const form = e.target;
        const name = form.name.value
        const photo = form.photo.value
        const email = form.email.value
        const password = form.password.value
        createUser(email, password)
        .then(result =>{
            const user = result.user;
            setUser(user)
        })
        .catch((error)=>{
            const errorCode = error.Code;
            const errorMessage = error.message
            alert(error)
        })
    }
  return (
    <div>
      <div className="hero bg-base-200 py-20">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h2 className="font-semibold text-3xl px-[7rem] py-6 text-center">
              Register
            </h2>
            <form onSubmit={handleRegister}className="card-body">


              
                {/* name */}
                <label className="label">Name</label>
                <input name="name" type="text" className="input" placeholder="Name" required />



                {/* photo */}
                <label className="label">Photo URL</label>
                <input name="photo" type="text" className="input" placeholder="Photo URL" required />

                  {/* email */}
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input name="email" type="email" className="input" placeholder="Email" required />
                

                {/* passwd */}
                <label className="label">Password</label>
                <input name="password"
                  type="password"
                  className="input"
                  placeholder="Password" required
                />
                
                <button type="submit" className="btn btn-neutral mt-4">Register</button>
                <p className="font-semibold text-center pt-5">
                  Already hava an account?{" "}
                  <Link to={"/auth/login"} className="text-secondary">Login</Link>
                </p>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
