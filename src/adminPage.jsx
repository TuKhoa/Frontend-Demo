import "./adminPage.css";
import { LogOut, User, Shield, UsersRound } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./UserContext.jsx";
function Admin_Page() {
    // Dữ liệu người dùng

    const navigate=useNavigate();

   const {users,setUsers,deleteUser} = useContext(UserContext);


    // State cho tìm kiếm
    const [searchTerm, setSearchTerm] = useState("");

    // Lọc danh sách người dùng theo từ khóa tìm kiếm
    const filteredUsers = users.filter(user => {
        const search = searchTerm.toLowerCase();
        return (
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search) ||
            user.role.toLowerCase().includes(search)
        );
    });

    // Hàm lấy style cho vai trò
    const getRoleStyle = (role) => {
        switch(role) {
            case "Admin":
                return {
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600'
                };
            case "Quản lý":
                return {
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600'
                };
            default:
                return {
                    background: '#e0e7ff',
                    color: '#4f46e5',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600'
                };
        }
    };

    

    const [Show_popup,setShowPopup]=useState(false);

    const [newUser,setNewUser]=useState({
        name:'',
        email:'',
        role:'Người dùng',
        joinDate:''
    });

    const openPopup = ()=>{
        setShowPopup(true);
        const today = new Date().toISOString().split('T')[0];
        setNewUser({...newUser,joinDate:today});
    };

    const dong_popup = ()=>{
        setShowPopup(false);
        setNewUser({
            name:'',
            email:'',
            role:'Người dùng',
            joinDate:''
        });
    };

    const addUser = ()=>{
        if(newUser.name && newUser.email){
            setUsers([...users,newUser]);
            dong_popup(); // ✅ Sửa từ closePopup thành dong_popup
        }
        else{
            alert('Vui lòng điền đầy đủ thông tin người dùng mới!');
        }
    };

    const hande_logout = ()=>{

        navigate('/');
    }

    return (
        <div className="tong">
            <div className="frame_1">
                <div className="logo_heading">
                    <h3>CHÀO MỪNG ADMIN!</h3>
                    <p>Admin portal</p>
                </div>

                <div className="tquan">
                    <h3>Tổng quan</h3>
                    <p>
                        <Shield size={15} />Số lượng quản lý
                    </p>
                    <p>
                        <User size={15} />Số lượng user
                    </p>
                    <p>
                        <UsersRound size={15} /> Danh sách người dùng
                    </p>
                </div>

                <div className="tquan" style={{ marginTop: '10px' }}>
                    <div onClick={hande_logout}>
                        <LogOut size={20} /> <span>Đăng xuất</span>
                    </div>
                </div>
            </div>

            <div className="frame_2">
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginLeft: '35px',
                    marginRight: '35px',
                    marginTop: '30px',
                    marginBottom: '20px'
                }}>
                    <h1 style={{ 
                        fontSize: '25px', 
                        margin: 0,
                        color: '#1f2937' 
                    }}>
                        CHÀO MỪNG ADMIN NGUYỄN VĂN A
                    </h1>
                    
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                            onClick={openPopup}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '6px',
                                border: '2px solid #4f46e5',
                                background: '#4f46e5',
                                color: 'white',
                                cursor: 'pointer',
                                fontWeight: '500'
                            }}
                        >
                            Thêm user
                        </button>
                    </div>
                </div>

                {/* Statistics Section */}
                <div className="thongke">
                    <div className="chung">
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <div className="stat-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                            </div>
                            <span className="stat-trend up">↑ 12%</span>
                        </div>
                        <p style={{ fontSize: '14px', marginLeft: '20px', color: "#6b7280", marginBottom: '0px', marginTop: '10px' }}>
                            Tổng người dùng
                        </p>
                        <b style={{ marginLeft: '20px', fontFamily: 'Cormorant Garamond, serif', fontSize: '30px' }}>24,907</b>
                        <p style={{ fontSize: '11px', color: "#6b7280", marginLeft: '20px', marginTop: '15px' }}>
                            ↑ tổng user tăng thêm 12% so với tháng trước
                        </p>
                    </div>

                    <div className="chung">
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <div className="stat_icon_down">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                    <path d="M9 12l2 2 4-4"></path>
                                </svg>
                            </div>
                            <span className="stat-trend down">↓ 5%</span>
                        </div>
                        <p style={{ fontSize: '14px', marginLeft: '20px', color: "#6b7280", marginBottom: '0px', marginTop: '10px' }}>
                            Số lượng quản lý
                        </p>
                        <b style={{ marginLeft: '20px', fontFamily: 'Cormorant Garamond, serif', fontSize: '30px' }}>2,869</b>
                        <p style={{ fontSize: '11px', color: "#6b7280", marginLeft: '20px', marginTop: '15px' }}>
                            ↓ quản lý giảm 5% so với tháng trước
                        </p>
                    </div>

                    <div className="chung">
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <div className="stat-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </div>
                            <span className="stat-trend up">↑ 15%</span>
                        </div>
                        <p style={{ fontSize: '14px', marginLeft: '20px', color: "#6b7280", marginBottom: '0px', marginTop: '10px' }}>
                            Tổng User
                        </p>
                        <b style={{ marginLeft: '20px', fontFamily: 'Cormorant Garamond, serif', fontSize: '30px' }}>22,038</b>
                        <p style={{ fontSize: '11px', color: "#6b7280", marginLeft: '20px', marginTop: '15px' }}>
                            ↑ user tăng thêm 15% so với tháng trước
                        </p>
                    </div>
                </div>

                {/* Table View */}
                <div className="tb">
                    <div className="thead">
                        <h3 className="table-title">Người dùng gần đây</h3>
                        <div className="search-box">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                            <input 
                                type="text" 
                                placeholder="Tìm kiếm người dùng..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Hiển thị số kết quả tìm kiếm */}
                    {searchTerm && (
                        <div style={{ 
                            padding: '12px 30px', 
                            background: '#f0f9ff', 
                            borderBottom: '1px solid #e0f2fe',
                            fontSize: '14px',
                            color: '#0369a1'
                        }}>
                            Tìm thấy <strong>{filteredUsers.length}</strong> kết quả cho "{searchTerm}"
                        </div>
                    )}

                    <table className="table">
                        <thead>
                            <tr>
                                <th>Người dùng</th>
                                <th>Email</th>
                                <th>Vai trò</th>
                                <th>Ngày tham gia</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user, index) => (
                                    <tr key={index}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span style={getRoleStyle(user.role)}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>{user.joinDate.split('-').reverse().join('/')}</td>
                                        <td>
                                            <button onClick={() => deleteUser(user.email)}>Xóa</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" style={{ 
                                        textAlign: 'center', 
                                        padding: '40px',
                                        color: '#6b7280'
                                    }}>
                                        Không tìm thấy người dùng nào phù hợp với "{searchTerm}"
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            
            {Show_popup && (
                <div className="popup_overlay" onClick={dong_popup}>
                    <div className="popup_Content" onClick={(e)=>e.stopPropagation()}>
                        <div className="popup_Header">
                            <h2>THÊM NGƯỜI DÙNG MỚI</h2>
                            <button className="close_btn" onClick={dong_popup}>×</button>
                        </div>

                        <div className="popup_body">
                            <div className="from_group">
                                <label>Tên người dùng</label>
                                <input 
                                    type="text" 
                                    placeholder="Nhập tên người dùng" 
                                    value={newUser.name}
                                    onChange={(e)=>setNewUser({...newUser,name:e.target.value})}
                                />
                            </div>

                            <div className="from_group">
                                <label>Nhập email</label>
                                <input 
                                    type="email"
                                    placeholder="Nhập email" 
                                    value={newUser.email}
                                    onChange={(e)=>setNewUser({...newUser,email:e.target.value})}
                                />
                            </div>

                            <div className="from_group">
                                <label>Vai trò</label>
                                <select
                                    value={newUser.role}
                                    onChange={(e)=>setNewUser({...newUser,role:e.target.value})}
                                >
                                    <option value="user1">Người dùng bậc 1</option>
                                    <option value="user2">Người dùng bậc 2</option>
                                    <option value="user3">Người dùng bậc 3</option>
                                    <option value="mana1">Quản lý bậc 1</option>
                                    <option value="mana2">Quản lý bậc 2</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>

                            <div className="from_group">
                                <label>Ngày tham gia</label>
                                <input 
                                    type="date"
                                    value={newUser.joinDate}
                                    onChange={(e)=>setNewUser({...newUser,joinDate:e.target.value})}
                                />
                            </div>

                            <div className="popup_footer">
                                <button onClick={addUser}>Thêm</button>
                                <button onClick={dong_popup}>Hủy</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Admin_Page;