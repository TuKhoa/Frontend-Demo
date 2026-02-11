import React from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext.jsx";
import { useContext } from "react";

// Mapping từ id sang key - cập nhật đủ 12 con
const pageIdMapping = {
  ti: "ti",
  suu: "suu", 
  dan: "dan",
  mao: "mao",
  thin: "thin",
  ty_ran: "ty_ran",
  ngo: "ngo",
  mui: "mui",
  than: "than",
  dau: "dau",
  tuat: "tuat",
  hoi: "hoi"
};

const pageConfigs = {
  ti: {
    name: "Tý (Chuột)",
    emoji: "🐭",
    color: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)",
    path: "/trang-ti",
    url: "https://ty.example.com",
  },
  suu: {
    name: "Sửu (Trâu)",
    emoji: "🐮",
    color: "linear-gradient(120deg, #f6d365 0%, #fda085 100%)",
    path: "/trang-suu",
    url: "https://suu.example.com",
  },
  dan: {
    name: "Dần (Hổ)",
    emoji: "🐯",
    color: "linear-gradient(to right, #ffecd2 0%, #fcb69f 100%)",
    path: "/trang-dan",
    url: "https://dan.example.com",
  },
  mao: {
    name: "Mão (Mèo)",
    emoji: "🐱",
    color: "linear-gradient(to top, #d299c2 0%, #fef9d7 100%)",
    path: "/trang-mao",
    url: "https://mao.example.com",
  },
  thin: {
    name: "Thìn (Rồng)",
    emoji: "🐲",
    color: "linear-gradient(to right, #fff1eb 0%, #ace0f9 100%)",
    path: "/trang-thin",
    url: "https://thin.example.com",
  },
  ty_ran: {
    name: "Tỵ (Rắn)",
    emoji: "🐍",
    color: "linear-gradient(to top, #96fbc4 0%, #f9f586 100%)",
    path: "/trang-ty",
    url: "https://ty-ran.example.com",
  },
  ngo: {
    name: "Ngọ (Ngựa)",
    emoji: "🐴",
    color: "linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)",
    path: "/trang-ngo",
    url: "https://ngo.example.com",
  },
  mui: {
    name: "Mùi (Dê)",
    emoji: "🐐",
    color: "linear-gradient(to top, #fbc2eb 0%, #a6c1ee 100%)",
    path: "/trang-mui",
    url: "https://mui.example.com",
  },
  than: {
    name: "Thân (Khỉ)",
    emoji: "🐵",
    color: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)",
    path: "/trang-than",
    url: "https://than.example.com",
  },
  dau: {
    name: "Dậu (Gà)",
    emoji: "🐔",
    color: "linear-gradient(120deg, #fab1a0 0%, #ff7675 100%)",
    path: "/trang-dau",
    url: "https://dau.example.com",
  },
  tuat: {
    name: "Tuất (Chó)",
    emoji: "🐶",
    color: "linear-gradient(to right, #a29bfe 0%, #6c5ce7 100%)",
    path: "/trang-tuat",
    url: "https://tuat.example.com",
  },
  hoi: {
    name: "Hợi (Lợn)",
    emoji: "🐷",
    color: "linear-gradient(to top, #fd79a8 0%, #e84393 100%)",
    path: "/trang-hoi",
    url: "https://hoi.example.com",
  },
};

export default function User() {
  const navigate = useNavigate();
  const {user} = useContext(UserContext)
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
        {user.allowed.map((pageId) => {
          // pageId giờ là string id trực tiếp (ti, suu, dan,...)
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
      </div>
    </div>
  );
}