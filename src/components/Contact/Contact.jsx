import React, {useState } from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'
function Contact() {

 const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "6a9383f4-3a6c-488c-8aef-e3c2ce138662");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>For any queries or assistance, feel free to reach out to us through phone, email, or our office. Our team is always ready to guide students, parents, and visitors with the right information.
            We look forward to connecting with you.</p>
            <ul>
                <li><img src={mail_icon} alt="" />samilasami21@gmail.com</li>
                <li><img src={phone_icon} alt="" />9876543210</li>
                <li><img src={location_icon} alt="" />Anna Nager, Chennai <br />India</li>
            </ul>
        </div>
        <div className="contact-col">
<form onSubmit={onSubmit}>
    <label>Your Name</label>
    <input type="text"  name='name' placeholder='Enter Your Name' required/>
    <label>Phone Number</label>
    <input type="tel"  name='phone' placeholder='Enter Your Phone Number' required/>
    <label>Write Your Message Here</label>
   <textarea name="message" rows='6' placeholder='Enter Your Message' required></textarea>
   <button type='submit' className='btn dark-btn'> Submit now <img src={white_arrow} alt="" /></button>
</form>
<span>{result}</span>
        </div>
    </div>
  )
}

export default Contact