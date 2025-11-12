import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminPage.css";

function AdminPage() {
  const [stats, setStats] = useState({
    userCount: 0,
    totalChats: 0,
    avgResponseTime: 0,
    highRiskUsers: [],
    chatsToday: 0,
    totalUsers: 0,
    riskBreakdown: { low: 0, moderate: 0, high: 0 }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch admin stats from backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        console.log("📊 Fetching admin stats...");
        const res = await axios.get("http://localhost:5000/api/admin/stats");
        console.log("✅ Stats received:", res.data);
        setStats(res.data);
        setError(null);
      } catch (error) {
        console.error("❌ Failed to fetch admin stats:", error);
        setError(error.response?.data?.message || "Failed to load statistics");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav>
        <ul>
          <li className="logo">
            <img
              src="https://i.postimg.cc/WzkCM20g/logo1.png"
              alt="CampusCare Logo"
            />
          </li>
          <li>
            <a href="/">
              <i className="fa fa-home"></i> Home
            </a>
          </li>
          <li>
            <a
              href="https://www.utp.edu.my/Pages/PCS.aspx"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa fa-university"></i> Visit UTP PCS
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa fa-heartbeat"></i> Mental Health
            </a>
          </li>
        </ul>
      </nav>

      {/* ===== INFO SECTION ===== */}
      <div className="info-section">
        {loading ? (
          <div className="empty-state">
            <h2>Loading Admin Dashboard...</h2>
            <p>Fetching statistics from database...</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <h2>⚠️ Error Loading Data</h2>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()}
              style={{
                marginTop: '20px',
                padding: '10px 20px',
                background: '#6d187c',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="upper-info">
              <div className="NumberOfUsers">
                <h3>👥 Users Registered Today</h3>
                <p style={{ fontSize: '48px', fontWeight: 'bold', color: 'white', margin: '10px 0' }}>
                  {stats.userCount}
                </p>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>
                  Total users: {stats.totalUsers}
                </p>
              </div>

              <div className="avgResponseTime">
                <h3>⚡ Avg Response Time</h3>
                <p style={{ fontSize: '48px', fontWeight: 'bold', color: 'white', margin: '10px 0' }}>
                  {stats.avgResponseTime}
                  <span style={{ fontSize: '24px' }}>ms</span>
                </p>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>
                  Based on all chats
                </p>
              </div>

              <div className="totalChatNumber">
                <h3>💬 Total Chats</h3>
                <p style={{ fontSize: '48px', fontWeight: 'bold', color: 'white', margin: '10px 0' }}>
                  {stats.totalChats}
                </p>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>
                  Today: {stats.chatsToday}
                </p>
              </div>
            </div>

            {/* Risk Level Breakdown */}
            <div className="lower-info">
              <h3>📊 Risk Level Distribution</h3>
              <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                <div style={{ 
                  flex: 1, 
                  background: 'rgba(76, 175, 80, 0.2)', 
                  padding: '15px', 
                  borderRadius: '10px',
                  borderLeft: '4px solid #4CAF50'
                }}>
                  <p style={{ margin: 0, fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>Low Risk</p>
                  <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                    {stats.riskBreakdown?.low || 0}
                  </p>
                </div>
                <div style={{ 
                  flex: 1, 
                  background: 'rgba(255, 193, 7, 0.2)', 
                  padding: '15px', 
                  borderRadius: '10px',
                  borderLeft: '4px solid #FFC107'
                }}>
                  <p style={{ margin: 0, fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>Moderate Risk</p>
                  <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                    {stats.riskBreakdown?.moderate || 0}
                  </p>
                </div>
                <div style={{ 
                  flex: 1, 
                  background: 'rgba(244, 67, 54, 0.2)', 
                  padding: '15px', 
                  borderRadius: '10px',
                  borderLeft: '4px solid #F44336'
                }}>
                  <p style={{ margin: 0, fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>High Risk</p>
                  <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                    {stats.riskBreakdown?.high || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* High Risk Users List */}
            <div className="lower-info">
              <h3>🚨 High Risk Users</h3>
              {stats.highRiskUsers.length === 0 ? (
                <p style={{ 
                  textAlign: 'center', 
                  fontSize: '18px', 
                  color: 'rgba(255,255,255,0.9)',
                  padding: '20px' 
                }}>
                  ✅ No high-risk users detected
                </p>
              ) : (
                <div style={{ marginTop: '15px' }}>
                  {stats.highRiskUsers.map((user, i) => (
                    <div 
                      key={i}
                      style={{
                        background: 'rgba(244, 67, 54, 0.1)',
                        padding: '15px 20px',
                        borderRadius: '10px',
                        marginBottom: '10px',
                        borderLeft: '4px solid #F44336'
                      }}
                    >
                      <p style={{ 
                        margin: 0, 
                        fontSize: '16px', 
                        fontWeight: 'bold',
                        color: 'white' 
                      }}>
                        {i + 1}. {user.email || user.username || user}
                      </p>
                      {user.lastRiskMessage && (
                        <p style={{ 
                          margin: '5px 0 0 0', 
                          fontSize: '13px',
                          color: 'rgba(255,255,255,0.7)',
                          fontStyle: 'italic'
                        }}>
                          "{user.lastRiskMessage}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ===== BACKGROUND BUBBLES ===== */}
      <div className="bubbles">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>
    </>
  );
}

export default AdminPage;