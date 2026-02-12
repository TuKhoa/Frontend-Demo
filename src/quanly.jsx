import React, { useState, useContext } from "react";
import { UserContext } from "./UserContext.jsx"; // ← Import context
import { useNavigate } from "react-router-dom"; // ← Import useNavigate

export default function QuanLy({ group }) {
  const { users, setUsers, user, setCurrentUser } = useContext(UserContext); // ← Lấy từ context
  const navigate = useNavigate(); // ← Khởi tạo navigate
  const [selectedUser, setSelectedUser] = useState(null);
  const [tempAllowed, setTempAllowed] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ CHỈ GIỮ LẠI 6 CON GIÁP ĐẦU
  const allPages = [
    { id: "ti", name: "Tý (Chuột)", emoji: "🐭", group: "group1" },
    { id: "suu", name: "Sửu (Trâu)", emoji: "🐮", group: "group1" },
    { id: "dan", name: "Dần (Hổ)", emoji: "🐯", group: "group1" },
    { id: "mao", name: "Mão (Mèo)", emoji: "🐱", group: "group1" },
    { id: "thin", name: "Thìn (Rồng)", emoji: "🐲", group: "group2" },
    { id: "ty_ran", name: "Tỵ (Rắn)", emoji: "🐍", group: "group2" },
  ];

  const displayPages = allPages;
  const filteredUsersByRole = users.filter(
    (u) => u.role === "user2" || u.role === "user1"
  );
  const filteredUsers = filteredUsersByRole.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (u) => {
    setSelectedUser(u);
    // ✅ QUAN TRỌNG: Tạo bản sao độc lập của mảng allowed
    setTempAllowed([...(u.allowed || [])]);
  };

  const handleSave = () => {
    console.log("=== BẮT ĐẦU LƯU PHÂN QUYỀN ===");
    console.log("Selected User:", selectedUser.name);
    console.log("Temp Allowed:", tempAllowed);
    console.log("Users TRƯỚC khi update:", JSON.parse(JSON.stringify(users)));
    
    // ✅ SỬA LỖI: Tạo bản sao hoàn toàn mới của users array
    const updatedUsers = users.map((u) => {
      // So sánh cả id và email để đảm bảo đúng user
      if (u.id === selectedUser.id || u.email === selectedUser.email) {
        console.log(`✅ Đang cập nhật user: ${u.name}`);
        console.log(`   Allowed CŨ:`, u.allowed);
        console.log(`   Allowed MỚI:`, tempAllowed);
        return {
          ...u,
          // ✅ Tạo mảng MỚI hoàn toàn, không dùng reference cũ
          allowed: [...tempAllowed],
        };
      }
      // ✅ Trả về user không thay đổi (GIỮ NGUYÊN allowed của họ)
      console.log(`⏭️  Bỏ qua user: ${u.name}, allowed giữ nguyên:`, u.allowed);
      return u;
    });
    
    console.log("Users SAU khi update:", JSON.parse(JSON.stringify(updatedUsers)));
    setUsers(updatedUsers);

    // Cập nhật currentUser nếu đang phân quyền cho chính mình
    if (user && user.email === selectedUser.email) {
      setCurrentUser({
        ...user,
        allowed: [...tempAllowed] // Tạo mảng mới
      });
    }

    // Reset modal
    setSelectedUser(null);
    setTempAllowed([]);
    console.log("=== KẾT THÚC LƯU PHÂN QUYỀN ===\n");
    alert("Đã lưu phân quyền");
  };

  // ✅ Hàm đăng xuất
  const handleLogout = () => {
    setCurrentUser(null); 
    navigate("/"); // Chuyển về trang chủ
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f8f9fc",
        minHeight: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      {/* Header tím gradient chuẩn ảnh */}
      <div
        style={{
          background: "linear-gradient(to right, #6a11cb, #2575fc)",
          padding: "30px",
          borderRadius: "15px",
          color: "white",
          textAlign: "center",
          marginBottom: "30px",
          position: "relative",
        }}
      >
        {/* Nút đăng xuất ở góc phải */}
        <button
          onClick={handleLogout}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            border: "2px solid white",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "white";
            e.target.style.color = "#6a11cb";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
            e.target.style.color = "white";
          }}
        >
          <span>🚪</span>
          Đăng xuất
        </button>

        <h2 style={{ margin: 0 }}>🎯 Hệ Thống Quản Lý User</h2>
        <p style={{ opacity: 0.9 }}>
          Quản lý và phân quyền truy cập cho người dùng
        </p>
      </div>

      <div
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h3 style={{ margin: 0, color: "#333" }}>Người dùng gần đây</h3>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Tìm kiếm người dùng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "10px 40px 10px 15px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                width: "250px",
                outline: "none",
              }}
            />
            <span
              style={{
                position: "absolute",
                right: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#aaa",
              }}
            >
              🔍
            </span>
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                borderBottom: "2px solid #f1f1f1",
                textAlign: "left",
                color: "#666",
                fontSize: "14px",
              }}
            >
              <th style={{ padding: "12px" }}>Người dùng</th>
              <th>Email</th>
              <th>Vai trò</th>
              <th>Ngày tham gia</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.email} style={{ borderBottom: "1px solid #f9f9f9" }}>
                <td style={{ padding: "15px", fontWeight: "600" }}>
                  {u.name}
                </td>
                <td style={{ color: "#666" }}>{u.email}</td>
                <td>
                  <span
                    style={{
                      backgroundColor: "#f0f0f0",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "12px",
                    }}
                  >
                    {u.role}
                  </span>
                </td>
                <td style={{ color: "#666" }}>{u.joinDate}</td>
                <td>
                  <button
                    onClick={() => openModal(u)}
                    style={{
                      border: "1px solid #6a11cb",
                      color: "#6a11cb",
                      padding: "6px 16px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      background: "white",
                      fontWeight: "600",
                    }}
                  >
                    Phân quyền
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Phân quyền */}
      {selectedUser && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              width: "450px",
              borderRadius: "15px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                backgroundColor: "#6a11cb",
                color: "white",
                padding: "15px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: "bold" }}>
                Phân Quyền Truy Cập Trang Web
              </span>
              <button
                onClick={() => {
                  setSelectedUser(null);
                  setTempAllowed([]);
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
            <div style={{ padding: "20px" }}>
              <p
                style={{
                  margin: "0 0 15px 0",
                  fontSize: "14px",
                  color: "#666",
                }}
              >
                Phân quyền cho: <strong>{selectedUser.name}</strong>
              </p>
              <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                {displayPages.map((page) => (
                  <label
                    key={page.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "12px",
                      border: "1px solid #eee",
                      borderRadius: "10px",
                      marginBottom: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={tempAllowed.includes(page.id)}
                      onChange={() =>
                        setTempAllowed((prev) =>
                          prev.includes(page.id)
                            ? prev.filter((i) => i !== page.id)
                            : [...prev, page.id]
                        )
                      }
                      style={{
                        marginRight: "15px",
                        width: "18px",
                        height: "18px",
                      }}
                    />
                    <span style={{ fontSize: "16px" }}>
                      {page.emoji} {page.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div
              style={{
                padding: "15px",
                borderTop: "1px solid #eee",
                textAlign: "right",
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                onClick={() => {
                  setSelectedUser(null);
                  setTempAllowed([]);
                }}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f0f0f0",
                  cursor: "pointer",
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleSave}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#6a11cb",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Lưu Phân Quyền
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}