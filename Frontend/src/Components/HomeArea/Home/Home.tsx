import { useNavigate } from "react-router-dom";
import { useTitle } from "../../../Utils/UseTitle";
import img from "../../../assets/Images/Enjoy Your Vacation Greeting Post card simple.png"
import "./Home.css";

export function Home(): JSX.Element {
    // Set the document title for the Home component
    useTitle("Vacations Home");

    const navigate = useNavigate();
    // Render the Home component
    // This component serves as the landing page for the vacation management system
    // It includes a hero section with a welcome message and a call-to-action button

    return (
        <div className="Home">
            <div className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">Welcome to Vacations</h1>
                    <h2 className="hero-subtitle">Discover Your Perfect Getaway</h2>
                <div className="home-image">
                    <img src={img} alt="Vacation destination" />
                </div>
                    <p className="hero-description">
                        Explore amazing destinations, create unforgettable memories, and plan your dream vacation with our comprehensive travel management system. From exotic beaches to mountain adventures, we've got you covered.
                    </p>
                </div>

            </div>
                    <button className="cta-button" onClick={() => navigate("/vacations")}>Start Exploring</button>

            <div className="features-section">
                <div className="feature-card">
                    <div className="feature-icon">🏖️</div>
                    <h3 className="feature-title">Beach Destinations</h3>
                    <p className="feature-description">
                        Relax on pristine beaches with crystal-clear waters and golden sands.
                    </p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">🏔️</div>
                    <h3 className="feature-title">Mountain Adventures</h3>
                    <p className="feature-description">
                        Experience breathtaking mountain views and thrilling outdoor activities.
                    </p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">🏛️</div>
                    <h3 className="feature-title">Cultural Experiences</h3>
                    <p className="feature-description">
                        Immerse yourself in rich cultures and discover historical landmarks.
                    </p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">✈️</div>
                    <h3 className="feature-title">Easy Planning</h3>
                    <p className="feature-description">
                        Plan your entire trip with our intuitive vacation management tools.
                    </p>
                </div>
            </div>
        </div>
    );
}
