import React, { useEffect, useState } from "react";
import underWeightImg from '../assets/underweight.jpg'
import normalWeightImg from '../assets/normalweight.jpg'
import overWeightImg from '../assets/overweight.jpg'
import obesityImg from '../assets/obesity.jpg'

function Bmi() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");
  const [image, setImage] = useState("");
  const [showResult, setShowResult] = useState(false);

  const calculateBMI = () => {
    if (height === "" || weight === "") {
      alert("Please enter height and weight");
      return;
    }
    const heightInMeters = Number(height) / 100;
    const bmiValue = Number(weight) / (heightInMeters * heightInMeters);
    setBmi(bmiValue.toFixed(2));
  };
  useEffect(() => {
    if (bmi !== "") {
      const bmiNumber = Number(bmi);
      if (bmiNumber < 18.5) {
        setStatus("Under Weight");
        setImage(underWeightImg);
      } else if (bmiNumber >= 18.5 && bmiNumber < 25) {
        setStatus("Normal Weight");
        setImage(normalWeightImg);
      } else if (bmiNumber >= 25 && bmiNumber < 30) {
        setStatus("Over Weight");
        setImage(overWeightImg);
      } else {
        setStatus("Obesity");
        setImage(obesityImg);
      }
      setShowResult(true);
    }
  }, [bmi]);
  const handleReset = () => {
    setHeight("");
    setWeight("");
    setBmi("");
    setStatus("");
    setImage("");
    setShowResult(false);
  };
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1 style={{ color: "dodgerblue" }}>BMI Calculator</h1>
      <label style={{color:"Black",fontWeight:"bold"}}>HEIGHT : </label>
      <input type="number"
      placeholder="Height (cm)"
      value={height}
      onChange={(e) => setHeight(e.target.value)}
      style={{width: "120px",
              padding: "5px",
              marginBottom: "20px",
      }}/><br/>
      <label style={{color:"Black",fontWeight:"bold"}}>WEIGHT : </label>
      <input type="number"
      placeholder="Weight (kg)"
      value={weight}
      onChange={(e) => setWeight(e.target.value)}
      style={{width: "120px",
              padding: "5px",
              marginBottom: "20px",
      }}/><br/>
      <button onClick={calculateBMI}
      style={{padding: "5px 10px",
              cursor: "pointer",
      }}>
        Calculate BMI
      </button>
      {showResult && (
        <div style={{ marginTop: "30px" }}>
          <p><strong>BMI:</strong>{bmi}</p>
          <p><strong>Status:</strong>{status}</p>
          <img src={image} alt={status}
          style={{width: "120px",
                  height: "120px",
          }}/><br/><br/>
          <button onClick={handleReset}
          style={{padding: "5px 10px",
                  cursor: "pointer",
          }}>Calculate Again</button>
        </div>
      )}
    </div>
  );
}

export default Bmi;