import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const SignIn = () => {

    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")

  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("") 
  
  const navigate = useNavigate();

  const submit=async(e)=>{

    e.preventDefaulf()
    setLoading("Please wait...")

    try{
        const data = new FormData()

        data.append("email", email)
        data.append("password", password)

        const response = await axios.post("https://mkadrian.alwaysdata.net/api/signin",data)

        setLoading("")

        if(response.data.user){
            localStorage.setItem("user", JSON.stringify(response.data.user));
            setSuccess(response.data.message);

            setEmail("")
            setPassword("")

            setTimeout(()=>{

                navigate("/");
            },2000);
        }
        else{
            setError(response.data.message)
        }
    }
    catch(error){
        setLoading("")
        setError(error.data.message)
    }

  };


  return (
    <div    className='row justify-content-center mt-5'>
        <div    className='cardshadow col-md-6'>
            <h1>Sign In</h1>
            <form action="" onSubmit={submit}>
                <p className='text-warning'>{loading}</p>
                <p className='text-success'>{success}</p>
                <p className='text-danger'>{error}</p>


                <input type="email" placeholder='email' className='form-control'required value={email}onChange={(e)=>setEmail(e.target.value)}/>
                <br />

                <input type="password" placeholder='password' className='form-control' required value={password}onChange={(e)=>setPassword(e.target.value)}/>
                <br />

                <input type="submit" value={"sign in" }className='w-100 form-control text-black  bg-info mb-3'/>


                <b>Don't have an account?<Link to={'/signup'}>Sign Up</Link></b>
                <br />
                <br />

            </form>

        </div>

    </div>
  )
}

export default SignIn