import React from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext.jsx";
import { useContext } from "react";

const pageConfigs = {
  1: {
    name: "Tý (Chuột)",
    emoji: "🐭",
    color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    path: "/1",
    url: "https://ty.example.com",
  },
  2: {
    name: "Sửu (Trâu)",
    emoji: "🐮",
    color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    path: "/2",
    url: "https://suu.example.com",
  },
  3: {
    name: "Dần (Hổ)",
    emoji: "🐯",
    color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    path: "/3",
    url: "https://dan.example.com",
  },
  4: {
    name: "Mão (Mèo)",
    emoji: "🐱",
    color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    path: "/4",
    url: "https://mao.example.com",
  },
  5: {
    name: "Thìn (Rồng)",
    emoji: "🐲",
    color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    path: "/5",
    url: "https://thin.example.com",
  },
  6: {
    name: "Tỵ (Rắn)",
    emoji: "🐍",
    color: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    path: "/6",
    url: "https://ty-ran.example.com",
  },
  7: {
    name: "Ngọ (Ngựa)",
    emoji: "🐴",
    color: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    path: "/7",
    url: "https://ngo.example.com",
  },
  8: {
    name: "Mùi (Dê)",
    emoji: "🐐",
    color: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    path: "/8",
    url: "https://mui.example.com",
  },
  9: {
    name: "Thân (Khỉ)",
    emoji: "🐵",
    color: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    path: "/9",
    url: "https://than.example.com",
  },
  10: {
    name: "Dậu (Gà)",
    emoji: "🐔",
    color: "linear-gradient(120deg, #f6d365 0%, #fda085 100%)",
    path: "/10",
    url: "https://dau.example.com",
  },
  11: {
    name: "Tuất (Chó)",
    emoji: "🐶",
    color: "linear-gradient(to right, #ffecd2 0%, #fcb69f 100%)",
    path: "/11",
    url: "https://tuat.example.com",
  },
  12: {
    name: "Hợi (Lợn)",
    emoji: "🐷",
    color: "linear-gradient(to top, #fbc2eb 0%, #a6c1ee 100%)",
    path: "/12",
    url: "https://hoi.example.com",
  },
};

export default function UserDashboard() {
  const navigate = useNavigate();
  const {user} = useContext(UserContext)
  const allowedPages = user?.allowed || [];
  
  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f0f2f5",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      {/* Profile Card giống user.jsx */}
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "24px",
          display: "flex",
          alignItems: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "linear-gradient(45deg, #6a11cb, #2575fc)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "50px",
            fontWeight: "bold",
            marginRight: "30px",
            boxShadow: "0 8px 16px rgba(106, 17, 203, 0.3)",
          }}
        >
          {user.name.charAt(0)}
        </div>

        <div style={{ flexGrow: 1 }}>
          <h1 style={{ margin: 0, fontSize: "32px", color: "#1a1a1a" }}>
            {user.name || "Người dùng"}
          </h1>
          <p style={{ color: "#666", margin: "8px 0", fontSize: "18px" }}>
            {user.email || "email@example.com"}
          </p>
          <span
            style={{
              backgroundColor: "#6a11cb",
              color: "white",
              padding: "6px 18px",
              borderRadius: "20px",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            {user.role || "Người dùng"}
          </span>
        </div>

        <div style={{ display: "flex", gap: "50px", textAlign: "center" }}>
          <div>
            <div
              style={{ fontSize: "36px", fontWeight: "bold", color: "#2575fc" }}
            >
              {allowedPages.length}
            </div>
            <div style={{ fontSize: "14px", color: "#888", marginTop: "4px" }}>
              Trang web được phép
            </div>
          </div>
          <div>
            <div
              style={{ fontSize: "36px", fontWeight: "bold", color: "#1a1a1a" }}
            >
              {user.joinDate || "Chưa có"}
            </div>
            <div style={{ fontSize: "14px", color: "#888", marginTop: "4px" }}>
              Ngày tham gia
            </div>
          </div>
        </div>
      </div>

      {/* Danh sách trang */}
      <h2
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "30px",
          color: "#333",
        }}
      >
        🌐 Các trang web bạn có quyền truy cập
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        {allowedPages.map((pageId) => {
          const page = pageConfigs[pageId];
          if (!page) return null;

          return (
            <div
              key={pageId}
              style={{
                background: page.color,
                padding: "35px",
                borderRadius: "24px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                transition: "transform 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div style={{ fontSize: "70px", marginBottom: "20px" }}>
                {page.emoji}
              </div>
              <h3 style={{ margin: "10px 0", fontSize: "24px" }}>
                {page.name}
              </h3>
              <p
                style={{
                  color: "rgba(0,0,0,0.5)",
                  fontSize: "14px",
                  marginBottom: "25px",
                }}
              >
                {page.url}
              </p>
              <button
                onClick={() => navigate(page.path)}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "none",
                  backgroundColor: "#6a11cb",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "16px",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(106, 17, 203, 0.2)",
                }}
              >
                Truy cập ngay →
              </button>
            </div>
          );
        })}

        {allowedPages.length === 0 && (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              color: "#888",
              fontSize: "18px",
              padding: "60px 0",
            }}
          >
            Bạn chưa được cấp quyền truy cập trang nào.
          </div>
        )}
      </div>
    </div>
  );
}