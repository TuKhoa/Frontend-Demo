import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext.jsx";

const allPages = [
  { id: 7,  name: "Ngọ (Ngựa)", emoji: "🐴" },
  { id: 8,  name: "Mùi (Dê)", emoji: "🐐" },
  { id: 9,  name: "Thân (Khỉ)", emoji: "🐵" },
  { id: 10, name: "Dậu (Gà)",  emoji: "🐔" },
  { id: 11, name: "Tuất (Chó)", emoji: "🐶" },
  { id: 12, name: "Hợi (Lợn)",  emoji: "🐷" },
];

export default function QL3() {
  const navigate = useNavigate();
  const { users, setUsers } = useContext(UserContext);
  
  // Lọc những user thuộc nhóm của QL3
  const usersInGroup = users.filter(u => u.role.toLowerCase() === 'user3');
  
  const [selectedUser, setSelectedUser] = useState(null);
  const [tempAllowed, setTempAllowed] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Lọc người dùng theo từ khóa tìm kiếm
  const filteredUsers = usersInGroup.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (user) => {
    setSelectedUser(user);
    // Lấy quyền hiện tại của user cho tất cả các trang
    const currentAllowed = user.allowed || [];
    setTempAllowed(currentAllowed);
  };

  const handleSave = () => {
    // Cập nhật users trong context
    const updatedUsers = users.map((u) => {
      if (u.email === selectedUser.email) {
        return {
          ...u,
          allowed: tempAllowed,
        };
      }
      return u;
    });

    setUsers(updatedUsers);
    alert("Đã lưu phân quyền thành công!");

    setSelectedUser(null);
    setTempAllowed([]);
  };

  const handleLogout = () => {
    navigate('/');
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
      {/* Header gradient */}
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
        <h2 style={{ margin: 0 }}>Quản lý 3 - Nhóm trang 7-12</h2>
        <p style={{ opacity: 0.9, margin: "8px 0 0" }}>
          Quản lý và phân quyền truy cập cho người dùng
        </p>
        
        {/* Nút đăng xuất */}
        <button
          onClick={handleLogout}
          style={{
            position: "absolute",
            top: "30px",
            right: "30px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "2px solid white",
            backgroundColor: "transparent",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "white";
            e.currentTarget.style.color = "#6a11cb";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "white";
          }}
        >
          🚪 Đăng xuất
        </button>
      </div>

      <div
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        {/* Header bảng + tìm kiếm */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h3 style={{ margin: 0, color: "#333" }}>
            Các user thuộc nhóm của Quản lý 3
          </h3>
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
                fontSize: "18px",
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
              <th>Quyền hiện tại</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => {
              const userPages = (user.allowed || [])
                .map(id => allPages.find(p => p.id === id))
                .filter(Boolean);
              
              return (
                <tr key={user.email} style={{ borderBottom: "1px solid #f9f9f9" }}>
                  <td style={{ padding: "15px", fontWeight: "600" }}>
                    {user.name}
                  </td>
                  <td style={{ color: "#666" }}>{user.email}</td>
                  <td>
                    <span
                      style={{
                        backgroundColor: "#f0f0f0",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td style={{ color: "#666" }}>{user.joinDate}</td>
                  <td>
                    <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                      {userPages.length > 0 ? (
                        userPages.map(page => (
                          <span key={page.id} style={{ fontSize: "20px" }}>
                            {page.emoji}
                          </span>
                        ))
                      ) : (
                        <span style={{ color: "#999", fontSize: "12px" }}>
                          Chưa có quyền
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <button
                      onClick={() => openModal(user)}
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
              );
            })}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <div style={{ textAlign: "center", color: "#888", padding: "40px 0" }}>
            Không tìm thấy người dùng nào
          </div>
        )}
      </div>

      {/* Modal phân quyền */}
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
              width: "500px",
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
                onClick={() => setSelectedUser(null)}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontSize: "24px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            <div style={{ padding: "20px" }}>
              <p
                style={{
                  margin: "0 0 20px 0",
                  fontSize: "14px",
                  color: "#666",
                }}
              >
                Phân quyền cho: <strong>{selectedUser.name}</strong>
              </p>

              <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                {allPages.map((page) => (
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
                      backgroundColor: tempAllowed.includes(page.id) 
                        ? "#f0f0ff" 
                        : "white",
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
                        cursor: "pointer",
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
                padding: "15px 20px",
                borderTop: "1px solid #eee",
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
              }}
            >
              <button
                onClick={() => setSelectedUser(null)}
                style={{
                  padding: "8px 24px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f0f0f0",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleSave}
                style={{
                  padding: "8px 24px",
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