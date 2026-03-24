import axios from 'axios'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  
  const[loading,setLoading]=useState()
  const[success, setSuccess]=useState()
  const[error,setError]=useState("") 
  
  const[phone,setPhone]=useState("")

  const images_url="https://mkadrian.alwaysdata.net/static/images/"

  // useLocation is the hook used to receive ur hooks from get products
  // {}-it's a fallback -brings pback porduct undefined
  const{product}=useLocation().state || {}



  const submit= async(e)=> {

    e.preventDefault()
    setLoading("please wait as we process your payment")

    try{

      const data = new FormData();

      data.append("phone", phone)
      data.append("amount", product.product_cost)
      data.append("photo", product.product_photo)

      const response = await axios.post("https://mkadrian.alwaysdata.net/api/mpesa_payment", data)
      setLoading("")
      setSuccess(response.message)
    }
    catch(error){
      setLoading("")
      setError(error.message)
    }
  }

  return (
    <div  className='col-md-6 text-center' onSubmit={submit}>
      <h1>Mpesa payments-lipa na mpesa</h1>

            {/* Feedback messages */}
      {loading && <p className='text-warning'>{loading}</p>}
      {success && <p className='text-success'>{success}</p>}
      {error && <p className='text-danger'>{error}</p>}

      <img src={images_url + product.product_photo} alt="fs"  className='product_img mt-5'/>

      <p  className='text-primary'> {product.product_name}</p>
      <p  className='text-secondary'> {product.description}</p>
      <p  className='text-success'> {product.product_cost}</p>

      <input type="tel" className='form-control' placeholder='Enter your phone number starting with 254' value={phone} onChange={(e)=>setPhone(e.target.value)}/>  <br />

      <input type="submit" className='btn btn-primary w-100 p-3' value={"make payment"}/>
      <br /><br /><br />
    </div>
  )
}

export default Mpesa