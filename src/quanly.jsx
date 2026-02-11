import React, { useState } from "react";

const allPages = [
  { id: "ti", name: "Tý (Chuột)", emoji: "🐭", group: "group1" },
  { id: "suu", name: "Sửu (Trâu)", emoji: "🐮", group: "group1" },
  { id: "dan", name: "Dần (Hổ)", emoji: "🐯", group: "group1" },
  { id: "mao", name: "Mão (Mèo)", emoji: "🐱", group: "group1" },
  { id: "thin", name: "Thìn (Rồng)", emoji: "🐲", group: "group2" },
  { id: "ty_ran", name: "Tỵ (Rắn)", emoji: "🐍", group: "group2" },
  { id: "ngo", name: "Ngọ (Ngựa)", emoji: "🐴", group: "group2" },
  { id: "mui", name: "Mùi (Dê)", emoji: "🐐", group: "group2" },
  { id: "than", name: "Thân (Khỉ)", emoji: "🐵", group: "group2" },
  { id: "dau", name: "Dậu (Gà)", emoji: "🐔", group: "group2" },
  { id: "tuat", name: "Tuất (Chó)", emoji: "🐶", group: "group2" },
  { id: "hoi", name: "Hợi (Lợn)", emoji: "🐷", group: "group2" },
];

export default function QuanLy({ users, setUsers, group }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [tempAllowed, setTempAllowed] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const displayPages = allPages;

  const filteredUsersByRole = users.filter(
    (user) => user.role === "user2" || user.role === "user3"
  );

  const filteredUsers = filteredUsersByRole.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const openModal = (user) => {
    setSelectedUser(user);
    setTempAllowed(user.allowed || []);
  };

  const closeModal = () => {
    setSelectedUser(null);
    setTempAllowed([]);
  };

  const handleSave = () => {
    const updatedUsers = users.map((u) => {
      if (u.id === selectedUser.id) {
        return {
          ...u,
          allowed: [...new Set(tempAllowed)],
        };
      }
      return u;
    });
    setUsers(updatedUsers);
    closeModal();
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
      <div
        style={{
          background: "linear-gradient(to right, #6a11cb, #2575fc)",
          padding: "30px",
          borderRadius: "15px",
          color: "white",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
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
            {filteredUsers.map((user) => (
              <tr key={user.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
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
            ))}
          </tbody>
        </table>
      </div>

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
                onClick={closeModal}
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
                Phân quyền cho: {selectedUser.name}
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
                            : [...prev, page.id],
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
                onClick={closeModal}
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