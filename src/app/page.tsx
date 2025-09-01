"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";

export default function Home() {
  
    const router = useRouter();

  //formik logic-
const formik = useFormik ({
  initialValues: {
    name: "",
    email:"",
    country:"Germany",
    terms:"",
  },

//validate form- menas ky cheez kitni required rhegi puri cheeze shi hai ki nhi before submitting form.

validationSchema: 
Yup.object({
  name: Yup.string().max(15,'Name must be lower than 15 words or 15.').required("Name is required"),
  email: Yup.string().email("Invalid email address!").required("Email is required"),
  terms: Yup.array().required("Terms of service must be checked")
}),

//submit form-
  onSubmit: (values) => {
    // You can handle form submission here, e.g. send data to server or show an alert
    console.log("Form submitted:", values);
    const params = new URLSearchParams(values).toString();
    router.push(`/success?${params}`);

  },
});

console.log(formik.values);



  return (
  <div>
    <main className="h-screen flex items-center justify-center ">
      <form onSubmit={formik.handleSubmit} className="h-4/5 bg-white flex rounded-lg max-sm:w-[95vw] max-sm:h-[98vh] sm:m-3.5">
      <div className="flex-1 text-gray-700 p-2">
        
        <h1 className="text-3xl pb-2 lato-black-italic max-sm:pb-1">Let's Get Started!</h1>
        <p className="lato-italic text-lg text-gray-500">
          Join our E-learning platform today and unlock over 500+ courses and digital assets ready to download.
        </p>

          <div className="mt-2 max-sm:mt-2">
            {/* Name input-field */}
            <div className="pb-4">
              
              <label className={`block lato-black-italic pb-2 ${ formik.touched.name && formik.errors.name? "text-red-400" : ""}`} htmlFor="name">
                {formik.touched.name && formik.errors.name? formik.errors.name: "Name"}
                </label>
              
              <input className="border-2 border-gray-500 p-2 w-1/2 focus:border-gray-700 outline-none" 
              type="text" 
              name="name" 
              value={formik.values.name} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
              placeholder="Enter your name" />
            </div>

            {/* Email input-field */}
            <div className="pb-4">
              <label className={`block lato-black-italic pb-2 ${formik.touched.email && formik.errors.email? "text-red-400" : ""}` } htmlFor="Email">
              {formik.touched.email && formik.errors.email? formik.errors.email : "Email"}
              </label>
              
              <input className="border-2 border-gray-500 p-2 w-1/2 focus:border-gray-700 outline-none" 
              type="email" 
              name="email" 
              value={formik.values.email} 
              onChange={formik.handleChange}  
              placeholder="Enter your Email" />
            </div>

            {/* Country input-field */}
            <div className="pb-4">
              <label className='block lato-black-italic pb-2' htmlFor="Country">Country</label>
             
             <select className="border-2 border-gray-500 p-2 w-1/2 focus:border-gray-700 outline-none"
             name="country" 
             value={formik.values.country} 
             onChange={formik.handleChange} >
              
                <option>United States</option>
                <option>California</option>
                <option>India</option>
                <option>Germany</option>
             
             </select>
            </div>
           
           {/* Terms of Service */}
            <div className="pb-4 max-sm:pb-2 ">
              <label className={`block lato-black-italic pb-2 ${formik.touched.terms && formik.errors.terms? "text-red-400" : ""}` } 
              htmlFor="terms">{formik.touched.terms && formik.errors.terms? formik.errors.terms : "Terms of service"}</label>
              
              <div className="flex items-center gap-2">
                <input className=" text-red-800-500"
                onChange={formik.handleChange} 
                type="checkbox" 
                name="terms" 
                value='checked' />
                
                <p className="text-sm lato-italic text-gray-500">I agree to the Terms and Services that my data will be taken and sold.</p>
              </div>
            </div>

            <button type="submit" className="border-2 lato-black-italic bg-gray-50 text-black-300  w-full md:mt-3">Start learning today!</button>
          </div>      
      </div>
      <div className="flex-1 relative h-full flex items-center justify-center max-sm:hidden">
        <img className="object-cover  rounded-lg h-full w-full " src="/girl.jpeg" alt="Cartoon-image" />
      </div>
      </form>
    </main>
  </div>
  );
}
