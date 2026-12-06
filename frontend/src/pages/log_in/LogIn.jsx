import "./LogIn.css";
import InputObraznic from "../../pages/sign_up/input/input.jsx";
import nameImage from "../../assets/fullNameIcon.png";
import lockImage from "../../assets/lockImage.png";
import { useState } from "react";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="inputs-wrapper">
      <div className="title-wrapper">
        <p>Bine ai revenit influencer IT</p>
      </div>
      <InputObraznic text={"Email"} image={nameImage} setThing={setEmail} />
      <InputObraznic
        text={"Password"}
        image={lockImage}
        setThing={setPassword}
      />
      <div className="button-wrapper">
        <button
          onClick={() => {
            console.log(email, ">>>>", password);
          }}
        >
          Log In
        </button>
      </div>
    </div>
  );
}
