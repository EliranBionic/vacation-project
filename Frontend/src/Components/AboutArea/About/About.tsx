import { useTitle } from "../../../Utils/UseTitle";
import "./About.css";

export function About(): JSX.Element {
    useTitle("Vacations About");

    return (
        <div className="About">
            <div>

            <h1>About Vacations</h1>
            <p>
                Vacations is a web application designed to help users manage their vacation requests and approvals efficiently. 
                It provides a user-friendly interface for employees to submit vacation requests and for managers to review and approve them.
            </p>
            <p>
                The application is built with modern web technologies, ensuring a responsive and intuitive user experience. 
                It aims to streamline the vacation management process, reducing paperwork and improving communication between employees and management.
            </p>
            <p>
                We hope you find Vacations helpful in managing your time off effectively!
            </p>
            </div>
            
            <ul>
            <h2>Features</h2>
                <li>Submit vacation requests easily</li>
                <li>Review and approve requests as a manager</li>
                <li>User authentication and authorization</li>
                <li>View vacation history</li>
                <li>Track vacation balances</li>
                <li>Receive notifications for request updates</li>
            </ul>
            <ul>
            <h2>Technologies Used</h2>
                <li>React.js for the Frontend</li>
                <li>Node.js and Express for the Backend</li>
                <li>MySQL for the Database</li>
                <li>CSS for Styling</li>
                <li>JWT for User Authentication</li>
                <li>Axios for API Requests</li>
                <li>RESTful API for Communication between Frontend and Backend</li>
                <li>Docker for Containerization</li>
                <li>Mocha for Testing</li>
                <li>Chai for Assertion Library</li>
                <li>Supertest for API Testing</li>
            </ul>
       
        </div>
    );
}
