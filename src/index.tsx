import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "./components/Button";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">Design System Demo</h1>
      <div className="row g-3">
        <div className="col-auto">
          <Button variant="primary">Start Recording</Button>
        </div>
        <div className="col-auto">
          <Button variant="secondary">Secondary</Button>
        </div>
        <div className="col-auto">
          <Button variant="success">Success</Button>
        </div>
        <div className="col-auto">
          <Button variant="danger">Danger</Button>
        </div>
        <div className="col-auto">
          <Button variant="outline-primary">Outline</Button>
        </div>
      </div>
      <div className="row g-3 mt-3">
        <div className="col-auto">
          <Button size="sm">Small</Button>
        </div>
        <div className="col-auto">
          <Button>Regular</Button>
        </div>
        <div className="col-auto">
          <Button size="lg">Large</Button>
        </div>
        <div className="col-auto">
          <Button disabled>Disabled</Button>
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
