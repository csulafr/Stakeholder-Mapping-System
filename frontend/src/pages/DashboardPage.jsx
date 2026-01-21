import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import "./DashboardPage.css";
import Navbar from "../components/Navbar";
import backgroundImage from "../assets/bg-card.jpg";
import handshakeImage from "../assets/handshake-industrial.jpg";
import searchIcon from "../assets/icon-search.svg";
import filterIcon from "../assets/icon-filter.svg";
import { FaHome, FaSearch, FaTasks, FaArrowRight, FaChartBar, FaBolt, FaEdit, FaRedo } from "react-icons/fa";

const API_URL = "http://localhost:5050/api/stakeholders";

const DashboardPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [showStepCard, setShowStepCard] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStakeholder, setSelectedStakeholder] = useState(null);
  const navigate = useNavigate();

  const fetchStakeholders = async (query) => {
    if (query.trim() === "") {
      setSearchResults([]);
      setShowSuggestion(false);
      setShowStepCard(true);
      setSelectedStakeholder(null);
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/search?q=${query}`);
      setSearchResults(response.data);
      setShowSuggestion(response.data.length > 0);
      setShowStepCard(false);
      setSelectedStakeholder(null);
    } catch (error) {
      console.error("Error fetching stakeholders:", error);
      setSearchResults([]);
      setShowSuggestion(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    fetchStakeholders(value);
  };

  const handleStakeholderClick = (stakeholder) => {
    setSelectedStakeholder(stakeholder);
    setShowSuggestion(false);
  };

  const handleContinueClick = () => {
    if (selectedStakeholder) {
      // Mengarahkan ke halaman Engagement Priority dengan ID stakeholder di URL
      navigate(`/engagement-priority/${selectedStakeholder._id}`);
    }
  };

  const handleNoClick = () => {
    setShowSuggestion(false);
    setShowStepCard(true);
    setSelectedStakeholder(null);
  };

  const handleFilterClick = () => {
    setSearchTerm("");
    setSearchResults([]);
    setShowSuggestion(false);
    setShowStepCard(true);
    setSelectedStakeholder(null);
  };

  const handleSearchIconClick = () => {
    if (searchTerm.trim() !== "") {
      fetchStakeholders(searchTerm);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar />

      <div className="dashboard-container">
        {/* Kiri: Stakeholder Card */}
        <div className="left-column">
          <div
            className="stakeholder-card horizontal"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              color: "white",
            }}
          >
            <div className="image-wrapper">
              <img
                src={handshakeImage}
                alt="Handshake"
                className="stakeholder-image"
              />
            </div>
            <div className="stakeholder-content">
              <h2 className="stakeholder-title">Stakeholders</h2>
              <h3 className="stakeholder-subtitle">
                Managed Engagement Protocol
              </h3>
              <p className="stakeholder-desc">
                Stakeholders who are moderately <br />influential
                
                or affected by the project.
              </p>
              <p className="stakeholder-text">
                They may support, regulate, advise, <br />or observe,
                
                but do not hold decisive<br /> power or experience
                
                direct impact on<br /> core operations.
                
                Engagement is <br />routine or issue-based,
                <br />
                not continuous
              </p>
            </div>
          </div>
        </div>

        {/* === Search & Step Column === */}
        <div className="right-column">
          <div className="search-container">
            <label className="search-label">
              <br></br>
            </label>
            <div className="search-bar-wrapper">
              <div
                className="icon-left"
                onClick={handleFilterClick}
                style={{ cursor: "pointer" }}
              >
                <img src={filterIcon} alt="Filter" />
              </div>
              <input
                type="text"
                className="search-input"
                placeholder="Search Stakeholder By Name . . ."
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <div
                className="icon-right"
                onClick={handleSearchIconClick}
                style={{ cursor: "pointer" }}
              >
                <img src={searchIcon} alt="Search" />
              </div>
            </div>

            {/* Menampilkan pesan loading */}
            {isLoading && (
              <div className="loading-message">Mencari data...</div>
            )}

            {/* Tampilan daftar hasil pencarian sebagai dropdown */}
            {showSuggestion &&
              searchResults.length > 0 &&
              !selectedStakeholder && (
                <div className="search-dropdown">
                  {searchResults.map((stakeholder) => (
                    <div
                      key={stakeholder._id}
                      className="search-dropdown-item"
                      onClick={() => handleStakeholderClick(stakeholder)}
                    >
                      {stakeholder.name} (
                      {stakeholder.role ? stakeholder.role.name : "-"})
                    </div>
                  ))}
                </div>
              )}

            {/* Tampilan detail stakeholder yang dipilih */}
            {selectedStakeholder && (
              <div className="search-result-table">
                <div className="header-row">
                  <div>Stakeholder Name</div>
                  <div>Role</div>
                  <div>Stakeholder Type</div>
                  <div>Category</div>
                </div>
                {/* Menampilkan detail dari stakeholder yang dipilih */}
                <div key={selectedStakeholder._id} className="data-row">
                  <div>{selectedStakeholder.name}</div>
                  <div>
                    {selectedStakeholder.role
                      ? selectedStakeholder.role.name
                      : "-"}
                  </div>
                  <div>
                    {selectedStakeholder.stakeholderType
                      ? selectedStakeholder.stakeholderType.name
                      : "-"}
                  </div>
                  <div>{selectedStakeholder.engagementCategory}</div>
                </div>

                <div className="engagement-popup">
                  <div className="popup-title">
                    Continue to Engagement Priority
                  </div>
                  <div className="popup-buttons">
                    <button className="yes-btn" onClick={handleContinueClick}>
                      Yes
                    </button>
                    <button className="no-btn" onClick={handleNoClick}>
                      NO
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Jika tidak ada hasil dan pencarian sudah selesai */}
            {showSuggestion && searchResults.length === 0 && !isLoading && (
              <div className="no-results-message">
                Tidak ada data yang ditemukan.
              </div>
            )}
          </div>

          {showStepCard && (
            <div className="step-card">
              <div className="step-header">
                <h3>
                  <FaTasks style={{ marginRight: 8 }} /> User Navigation Steps
                </h3>
                {/* <button
                  className="close-btn1"
                  onClick={() => setShowStepCard(false)}
                >
                  x
                </button> */}
              </div>
              <div className="step-grid">
                {[
                  {
                    icon: <FaHome />,
                    title: "Open Main Dashboard",
                    desc: "Make sure you are on the main page of the application.",
                  },
                  {
                    icon: <FaSearch />,
                    title: "Search Name",
                    desc: "Type the name you want to find in the search bar.",
                  },
                  {
                    icon: <FaTasks />,
                    title: "Check Engagement Priority",
                    desc: "Decide whether to proceed to Engagement Priority or not.",
                  },
                  {
                    icon: <FaArrowRight />,
                    title: "Go to Engagement Priority",
                    desc: "If needed, click YES to open the Engagement Priority Page and click Next.",
                  },
                  {
                    icon: <FaChartBar />,
                    title: "Go to Deep Analysis",
                    desc: "If not needed, stay on the Deep Analysis Page to view detailed data.",
                  },
                  {
                    icon: <FaBolt />,
                    title: "Click Trigger",
                    desc: "Continue to the Deep Analysis (Extended) page.",
                  },
                  {
                    icon: <FaEdit />,
                    title: "Fill in Data",
                    desc: "Select a form, then fill in the Reengagement Status & Trigger Reason.",
                  },
                  {
                    icon: <FaRedo />,
                    title: "Restart to Beginning",
                    desc: "Click the three-line (menu) button in the top corner, select Main Dashboard to start over.",
                  },
                ].map((step, index) => (
                  <div className="step-box" key={index}>
                    <div className="step-icon">{step.icon}</div>
                    {/* <div className="step-number">
                      {String(index + 1).padStart(2, "0")}
                    </div> */}
                    <div className="step-title">{step.title}</div>
                    <div className="step-desc">{step.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
