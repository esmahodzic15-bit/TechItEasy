import { Link } from "react-router";

type SuccessViewProps = {
  message: string;
  onReset?: () => void;
};

export default function SuccessView({ message, onReset }: SuccessViewProps) {
  return (
    <div className="result" role="status">
      <h1>Thank you!</h1>
      <p>{message}</p>
      <div className="actions">
        <Link className="button" to="/volunteers">
          Find volunteers
        </Link>
        {onReset && (
          <button type="button" className="secondary" onClick={onReset}>
            Submit another
          </button>
        )}
        <Link className="button secondary" to="/">
          Return home
        </Link>
      </div>
    </div>
  );
}