import React from "react";
import Title from "../components/Title";
import { toast } from "react-toastify";
import UpperButton from "../components/UpperButton";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "8c4fc6f6-7597-4699-9553-5ce436889533");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast(data.message);
      setResult("");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="px-8 py-6 sm:py-10 sm:px-6 md:px-16 lg:px-24 xl:px-32 font">
        <Title text1={"Contact me"} text2={"Contact"} />

        <UpperButton />

        <div className="contact-container text-white nav-font flex flex-col lg:flex-row justify-between gap-8 mt-8">
          {/* Left Side */}
          <div className="left-side">
            <h2 className="text-2xl md:text-3xl font-bold">
              Let's discuss your projects
            </h2>

            <div className="icons-section flex items-start gap-4 my-5">
              <i className="fa-solid fa-envelope second-color text-2xl"></i>
              <div className="icon-content text-left">
                <h3 className="text-lg md:text-[1.3rem] font-bold">
                  Email Address
                </h3>
                <p className="font-semibold third-color break-words">
                  ehasun0909@gmail.com
                </p>
              </div>
            </div>

            <div className="icons-section flex items-start gap-4 my-5">
              <i className="fa-solid fa-phone-volume second-color text-2xl"></i>
              <div className="icon-content text-left">
                <h3 className="text-lg md:text-[1.3rem] font-bold">Phone</h3>
                <p className="font-semibold third-color">+880 1601503181</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <form className="right-side" onSubmit={onSubmit}>
            <h3 className="text-xl md:text-2xl font-bold">
              I'm always open to discussing your <br />
              <span className="text-[#6a59d1]">web develop</span>
              <span className="px-2">or</span>
              <span className="text-[#6a59d1]">partnership</span>
            </h3>

            {/* input section */}
            <div className="input-section mt-3">
              <div className="item-1">
                <input
                  type="text"
                  placeholder="Name"
                  name="Name"
                  className=""
                  required
                />
              </div>

              <div className="item-2 flex flex-col lg:flex-row lg:gap-3 gap-0">
                <input type="email" placeholder="Email" name="email" required />
                <input
                  type="text"
                  placeholder="What's your problem ?"
                  name="problem"
                  required
                />
              </div>

              <div className="item-3">
                <textarea
                  name="message"
                  placeholder="Explain in message"
                  required
                ></textarea>
              </div>

              <button className="primary-button cursor-pointer">
                {result ? result : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
