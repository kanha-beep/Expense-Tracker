import TrackerItems from "./TrackerItems.jsx";
import React, { useEffect, useState } from "react";
import api from "../utils/api.js";
import { Link } from "react-router-dom";
export default function TrackerList() {
  const [tracker, setTracker] = useState([]);
  const token = localStorage.getItem("token");
  //done = all tracker
  const getAllTracker = async () => {
    const res = await api.get("/tracker", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("1. All Tracker:", res.data);
    setTracker(res.data.txn)
  };
  //done = show all tracker
  useEffect(() => {
    getAllTracker();
  }, [token]);
  return (
    <div className="row">
      <div className="col-12">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Expense List</h2>
          <Link className="btn btn-success" to="/tracker/new">Add Expense</Link>
        </div>
        <ul className="list-group">
          {tracker && tracker.map((t) => (
            <TrackerItems key={t._id} amount={t} />
          ))}
        </ul>
      </div>
    </div>
  );
}
