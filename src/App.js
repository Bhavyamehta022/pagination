import ReactDOM from "react-dom/client";
import { Pagination } from "./components/Pagination.js";
const App = () => {
  return (
    <div>
      <Pagination />
    </div>
  );
};
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
