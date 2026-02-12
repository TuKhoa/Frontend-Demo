import React from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext.jsx";
import { useContext } from "react";

// Mapping từ số sang string id
const numberToId = {
  1: "ti",
  2: "suu",
  3: "dan",
  4: "mao",
  5: "thin",
  6: "ty_ran",
  
};

// Mapping từ id sang số
const idToNumber = {
  ti: 1,
  suu: 2,
  dan: 3,
  mao: 4,
  thin: 5,
  ty_ran: 6,
 
};

// ✅ CHỈ GIỮ LẠI 6 CON GIÁP ĐẦU
const pageConfigs = {
  ti: {
    name: "Tý (Chuột)",
    emoji: "🐭",
    color: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)",
    url: "https://ty.example.com",
  },
  suu: {
    name: "Sửu (Trâu)",
    emoji: "🐮",
    color: "linear-gradient(120deg, #f6d365 0%, #fda085 100%)",
    url: "https://suu.example.com",
  },
  dan: {
    name: "Dần (Hổ)",
    emoji: "🐯",
    color: "linear-gradient(to right, #ffecd2 0%, #fcb69f 100%)",
    url: "https://dan.example.com",
  },
  mao: {
    name: "Mão (Mèo)",
    emoji: "🐱",
    color: "linear-gradient(to top, #d299c2 0%, #fef9d7 100%)",
    url: "https://mao.example.com",
  },
  thin: {
    name: "Thìn (Rồng)",
    emoji: "🐲",
    color: "linear-gradient(to right, #fff1eb 0%, #ace0f9 100%)",
    url: "https://thin.example.com",
  },
  ty_ran: {
    name: "Tỵ (Rắn)",
    emoji: "🐍",
    color: "linear-gradient(to top, #96fbc4 0%, #f9f586 100%)",
    url: "https://ty-ran.example.com",
  },
};

export default function User() {
  const navigate = useNavigate();
  const {user} = useContext(UserContext);
  
  const handleLogout = () => {
    navigate("/");
  };
  
  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f0f2f5",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      {/* Profile Card chuẩn theo ảnh */}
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
            {user.name}
          </h1>
          <p style={{ color: "#666", margin: "8px 0", fontSize: "18px" }}>
            {user.email}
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
            {user.role}
          </span>
        </div>
        <div style={{ display: "flex", gap: "50px", textAlign: "center" }}>
          <div>
            <div
              style={{ fontSize: "36px", fontWeight: "bold", color: "#2575fc" }}
            >
              {user.allowed.length}
            </div>
            <div style={{ fontSize: "14px", color: "#888", marginTop: "4px" }}>
              Trang web được phép
            </div>
          </div>
          <div>
            <div
              style={{ fontSize: "36px", fontWeight: "bold", color: "#1a1a1a" }}
            >
              {user.joinDate}
            </div>
            <div style={{ fontSize: "14px", color: "#888", marginTop: "4px" }}>
              Ngày tham gia
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{
            marginLeft: "30px",
            padding: "12px 24px",
            borderRadius: "12px",
            border: "2px solid #ff4757",
            backgroundColor: "white",
            color: "#ff4757",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#ff4757";
            e.target.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "white";
            e.target.style.color = "#ff4757";
          }}
        >
          Đăng xuất
        </button>
      </div>

      {/* Grid danh sách trang con giáp */}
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
        {user.allowed.map((pageIdOrNumber) => {
          // Convert số thành string id nếu cần
          const pageId = typeof pageIdOrNumber === 'number' 
            ? numberToId[pageIdOrNumber] 
            : pageIdOrNumber;
          
          const page = pageConfigs[pageId];
          if (!page) return null;
          
          // Lấy số để navigate
          const pageNumber = typeof pageIdOrNumber === 'number' 
            ? pageIdOrNumber 
            : idToNumber[pageId];
          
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
              }}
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
                onClick={() => navigate(`/${pageNumber}`)}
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
      </div>
    </div>
  );
}