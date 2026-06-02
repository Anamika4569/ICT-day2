import { Button } from "@mui/material";
import { useEffect, useState } from "react";

const Name = () => {
  const [a, seta] = useState("");
  useEffect(()=>{ seta("JAVA")},[])

  return (
    <div>
      <h1>WELCOME {a}</h1>

      <Button variant="contained" onClick={() => seta("JAVA")}>
        Java
      </Button>&nbsp;&nbsp;

      <Button variant="contained" onClick={() => seta("PYTHON")}>
        Python
      </Button>&nbsp;&nbsp;

      <Button variant="contained" onClick={() => seta("REACT")}>
        React
      </Button>
    </div>
  );
};

export default Name