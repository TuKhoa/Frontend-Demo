import React, { useState, useEffect } from 'react';
import './test.css'
import { useNavigate } from 'react-router-dom';
import { useContext } from "react";
import { UserContext } from "./UserContext.jsx";

function Dang_nhap(){

    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remem, setRemem] = useState(false);
    
    const {users, accounts, setCurrentUser,setUsers} = useContext(UserContext);

    // Kiểm tra localStorage khi component mount
    useEffect(() => {
        const savedEmail = localStorage.getItem('savedEmail');
        const savedPassword = localStorage.getItem('savedPassword');
        const savedRemember = localStorage.getItem('rememberMe');
        
        if (savedRemember === 'true' && savedEmail && savedPassword) {
            setEmail(savedEmail);
            setPassword(savedPassword);
            setRemem(true);
        }
    }, []);

    const handle_login = () => {
        const account = accounts.find(a => a.email === email && a.password === password);
        
        if(account){
            const us = users.find(u => email === u.email);
            setCurrentUser(us);
            
            // Xử lý ghi nhớ đăng nhập
            if(remem){
                localStorage.setItem('savedEmail', email);
                localStorage.setItem('savedPassword', password);
                localStorage.setItem('rememberMe', 'true');
            } else {
                localStorage.removeItem('savedEmail');
                localStorage.removeItem('savedPassword');
                localStorage.removeItem('rememberMe');
            }
            
            // Điều hướng theo role
            if(us.role.toLowerCase() === 'admin'){
                
                navigate('/admin');
            }
            else if(us.role.toLowerCase() === 'mana2'){
                
                navigate('/QL2');
            }
            else if(us.role.toLowerCase() === 'user3'){
               
                navigate('/user3');
            }
            else if(us.role.toLowerCase() === 'user1'){
                navigate('/user1');
                
            }
            else if(us.role.toLowerCase() === 'user2'){
                navigate('/user1');
                
            }
            else if(us.role.toLowerCase() === 'mana1'){
                navigate('/QL1');
            }
        }
        else{
            alert('Email hoặc mật khẩu không đúng!');
        }
    }

    return (
        <div className="bgr">

            <div className="login_container">
                <div className='taomau'>
                    <div className='welcome-text'>
                        <div className='welcome-text-inner'>
                            <span>CHÀO MỪNG BẠN ĐÃ GHÉ THĂM WEBSITE CỦA CHÚNG TÔI</span>
                            <span>CHÀO MỪNG BẠN ĐÃ GHÉ THĂM WEBSITE CỦA CHÚNG TÔI</span>
                        </div>
                    </div>
                    <p style={{margin:'5px'}}>Hãy đăng nhập để tiếp tục</p>
                </div>

                <div className='input'>
                    <p>Hãy nhập email</p>
                    <input
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder='Nhập email của bạn' 
                     className='theinput' 
                     type="text" />
                </div>

                <div className='input'>
                    <p>Hãy nhập mật khẩu</p>
                    <input 
                     placeholder='Nhập mật khẩu của bạn' 
                     className='theinput' 
                     type="password" 
                     value={password}
                     onChange={(e) => {setPassword(e.target.value)}}
                     />
                </div>

                <div className='b'>
                    <div>
                        <input 
                            type="checkbox" 
                            checked={remem}
                            onChange={(e) => setRemem(e.target.checked)}
                        /> 
                        <span>Ghi nhớ đăng nhập?</span>
                    </div>
                     <button onClick={handle_login} className='button'>Đăng nhập</button>
                </div>
                
                <div className="divider">
                    <span>Hoặc đăng nhập với</span>
                </div>
            
                <div className="social-login">
                    <button className="social-button" onClick={() => alert('Đăng nhập với Google')}>
                        <svg width="18" height="18" viewBox="0 0 18 18">
                            <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                            <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.01a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
                            <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
                            <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
                        </svg>Google
                    </button>

                    <button className="social-button" onClick={() => alert('Đăng nhập với Facebook')}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>Facebook
                    </button>
                </div>
            </div>
            
        </div>

    );
}

export default Dang_nhap;