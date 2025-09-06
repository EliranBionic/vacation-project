import { useNavigate } from "react-router-dom";
import "./Page404.css";
import { ScrambledText } from "./ScrambledText";

export function Page404(): JSX.Element {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/home");
  };

  return (
    <div className="Page404">
      <div className="error-content">
        <h1 className="error-code">
          <ScrambledText text="404" className="scrambled-404" />
        </h1>
        <h2 className="error-title">
          <ScrambledText text="PAGE NOT FOUND" className="scrambled-title" />
        </h2>
        <p className="error-description">
          <ScrambledText
            text="The page you are looking for has vanished into the digital void."
            className="scrambled-description"
            scrambleSpeed={30}
          />
        </p>
        <button className="home-button" onClick={handleGoHome}>
          <ScrambledText text="RETURN HOME" className="scrambled-button" />
        </button>
      </div>
    </div>
  );
}
