import "./SignUp.css";
import InputObraznic from "./input/input.jsx";
import nameImage from "../../assets/fullNameIcon.png";
import phoneImage from "../../assets/phoneImage.png";
import mailImage from "../../assets/mailImage.png";
import lockImage from "../../assets/lockImage.png";
import { useState } from "react";

export default function SignUpPage() {
  const [rememberName, setRememberName] = useState();
  const [rememberPhone, setRememberPhone] = useState();
  return (
    <div className="signup-container">
      <div className="title-wrapper">
        <p>Pregatit sa devii influencer IT?</p>
      </div>
      <div className="inputs-wrapper">
        <InputObraznic
          text={"full name"}
          image={nameImage}
          setThing={setRememberName}
        />
        <InputObraznic
          text={"phone number"}
          image={phoneImage}
          setThing={setRememberPhone}
        />
        <InputObraznic text={"email"} image={mailImage} />
        <InputObraznic text={"password"} image={lockImage} />
        <InputObraznic text={"confirm password"} image={lockImage} />
      </div>
      <div className="button-wrapper">
        <button
          onClick={() => {
            console.log(rememberName, ">>>>", rememberPhone);
          }}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
