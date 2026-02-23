import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "80vh" }}>
            <h1 className="display-3 fw-bold text-danger">404</h1>
            <h3 className="mb-3">Page Not Found</h3>
            <p className="text-muted mb-4">The page you are looking for doesn’t exist.</p>

            <Link to="/" className="btn btn-dark px-4 py-2">
                Go Back Home
            </Link>
        </div>
    );
}
