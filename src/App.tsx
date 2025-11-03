import { useState } from "react";
import "./App.css";
import "./services/cache";
import reactLogo from "/assets/react.svg";
import viteLogo from "/assets/vite.svg";

export function App() {
  const [orders, setOrders] = useState<any>();
  const [customers, setCustomers] = useState<any>();

  return (
    <div>
      <main className="centeredcolumn">
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Vite + React</h1>
        <div className="card">
          <p>
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
        </div>
        <p className="read-the-docs">{"Click on the Vite and React logos to learn more"}</p>
        <div>
          <button onClick={async () => setOrders(await fetch("./orders").then(x => x.text()))}>GET {orders}</button>
          <button onClick={async () => setCustomers(await fetch("./customers").then(x => x.text()))}>GET2 {customers}</button>
          <button onClick={() => fetch("./orders", { method: "POST" }).then(x => x.text())}>POST </button>
          <button onClick={() => fetch("./orders", { method: "DELETE" }).then(x => x.text())}>DELETE</button>
        </div>
      </main>
    </div>
  );
}
