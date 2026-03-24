
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



const GetProducts = () => {

  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[products,setProducts]=useState([])

  const navigate = useNavigate()

  const image_url="https://mkadrian.alwaysdata.net/static/images/"

  // function to fetch the api
  const fetchProducts = async()=>{
    setLoading("Please wait as we retrieve your products")

    try {
      // call api
      const response=await axios.get("https://mkadrian.alwaysdata.net/api/getproductdetails")
      console.log("the resopnse is", response);
      
      setProducts(response.data)
      setLoading("")
      
    } catch (error) {
      setLoading("")
      setError(error.message)
    }

  };
  // end of function and callign of useEffect

  useEffect(()=>{
    fetchProducts()

  },[]);

  return (
    <div  className='row'>
        <h1>Available products</h1>

        <p  className='text-black'>{loading}</p>
        <p  className='text-danger'>{error}</p>

        {/* calling .map method to iterate thru each item  */}
        {products.map((product)=>(

 


        <div  className='col-md-3 justify-content-center'>

          <div  className='card shadow  mb-3 ' id='card'>

            <img src={image_url + product.product_photo} alt="cake" className='product_img mt-4 '/>

            <div  className='card-body'>
              <h5 className='text-black'>{product.product_name}</h5>
              <p  className='text-dark'>{product.product_description}</p>
              <p  className='text-black'>{product.product_cost}</p>
              <input type="button" className='btn btn-dark w-100'value={"Purchase now"} onClick={()=>navigate("/mpesa" ,{state:{product}})}/>
            </div>

          </div>

        </div>
))}


    </div>
  )
}

export default GetProducts