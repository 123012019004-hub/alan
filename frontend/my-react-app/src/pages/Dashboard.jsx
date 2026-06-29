import React, { useState } from "react";
import "./TrainBooking.css";
import trains from "../data/trains";

function TrainBooking() {

  // Major Railway Stations
  const stations = [
    "Chennai Egmore (MS)",
    "Chennai Central (MAS)",
    "Tambaram (TBM)",
    "Thanjavur (TJ)",
    "Tiruchirappalli (TPJ)",
    "Madurai (MDU)",
    "Coimbatore (CBE)",
    "Salem (SA)",
    "Erode (ED)",
    "Tirunelveli (TEN)",
    "Bengaluru (SBC)",
    "Hyderabad (HYB)",
    "Secunderabad (SC)",
    "Vijayawada (BZA)",
    "Visakhapatnam (VSKP)",
    "Mumbai CSMT",
    "Pune",
    "Ahmedabad",
    "New Delhi",
    "Howrah",
    "Kolkata",
    "Patna",
    "Lucknow",
    "Jaipur",
    "Goa",
    "Nagpur",
    "Ernakulam",
    "Kochi",
    "Mysuru",
    "Mangalore"
  ];

  // Train Classes
  const trainClasses = [
    "All Classes",
    "2S - Second Sitting",
    "SL - Sleeper",
    "3E - AC Economy",
    "3A - AC 3 Tier",
    "2A - AC 2 Tier",
    "1A - First AC",
    "CC - Chair Car",
    "EC - Executive Chair Car",
    "Vistadome"
  ];

  // Quota
  const quotas = [
    "General",
    "Tatkal",
    "Premium Tatkal",
    "Senior Citizen",
    "Ladies",
    "Divyang",
    "Lower Berth",
    "Foreign Tourist",
    "Duty Pass"
  ];

  // Today's Date
  const today = new Date().toISOString().split("T")[0];

  // States
  const [from, setFrom] = useState("Chennai Egmore (MS)");
  const [to, setTo] = useState("Thanjavur (TJ)");
  const [journeyDate, setJourneyDate] = useState(today);
  const [trainClass, setTrainClass] = useState("SL - Sleeper");
  const [quota, setQuota] = useState("General");

  // Swap Station
  const swapStation = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  // Search Button
  const handleSearch = () => {

    if (from === to) {
      alert("Source and Destination cannot be same.");
      return;
    }

    alert(`
Train Search

From : ${from}

To : ${to}

Journey : ${journeyDate}

Class : ${trainClass}

Quota : ${quota}
    `);

  };
  return (
  <div className="booking-container">

    <div className="booking-card">

      {/* Header */}

      <div className="booking-header">

        <div className="radio-group">

          <label>
            <input type="radio" defaultChecked />
            Book Ticket
          </label>

          <label>
            <input type="radio" />
            PNR Status
          </label>

          <label>
            <input type="radio" />
            Live Train
          </label>

        </div>

        <div className="header-title">
          <h2>Train Ticket Booking</h2>
          <p>IRCTC Authorized e-Ticketing</p>
        </div>

      </div>

      {/* Search Section */}

      <div className="search-grid">

        {/* FROM */}

        <div className="field">

          <label>FROM</label>

          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            {stations.map((station) => (
              <option key={station} value={station}>
                {station}
              </option>
            ))}
          </select>

        </div>

        {/* Swap */}

        <div className="swap">

          <button onClick={swapStation}>
            ⇄
          </button>

        </div>

        {/* TO */}

        <div className="field">

          <label>TO</label>

          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            {stations.map((station) => (
              <option key={station} value={station}>
                {station}
              </option>
            ))}
          </select>

        </div>

        {/* Journey Date */}

        <div className="field">

          <label>JOURNEY DATE</label>

          <input
            type="date"
            min={today}
            value={journeyDate}
            onChange={(e) => setJourneyDate(e.target.value)}
          />

        </div>

        {/* Class */}

        <div className="field">

          <label>CLASS</label>

          <select
            value={trainClass}
            onChange={(e) => setTrainClass(e.target.value)}
          >
            {trainClasses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

        {/* Quota */}

        <div className="field">

          <label>QUOTA</label>

          <select
            value={quota}
            onChange={(e) => setQuota(e.target.value)}
          >
            {quotas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

      </div>

      {/* Last Search */}

      <div className="last-search">

        <h3>Last Search</h3>

        <div className="history">

          <p>

            <strong>{from}</strong>

            &nbsp; ➜ &nbsp;

            <strong>{to}</strong>

          </p>

          <p>{journeyDate}</p>

          <p>{trainClass}</p>

          <p>{quota}</p>

        </div>

      </div>

      {/* Search Button */}

      <div className="search-area">

        <button
          className="search-btn"
          onClick={handleSearch}
        >
          SEARCH TRAINS
        </button>
        

      </div>

    </div>

  </div>
);

}

export default TrainBooking;