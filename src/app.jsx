import {Routes, Route} from 'react-router-dom';
import Dang_nhap from './trang_chu.jsx';
import Admin_Page from './adminPage.jsx';
import QL3 from './QL3.jsx';
import UserDashboard from './UserDashboard.jsx';
import User from './user.jsx';
import { UserContext } from "./UserContext.jsx";
import { useContext } from "react";
import QuanLy from './quanly.jsx';
import Anh_Khi from './9.jsx';
import Anh_Ga from './10.jsx';
import Anh_Cho from './11.jsx';
import Anh_Heo from './12.jsx';
import Anh_ti from './trang/trang_ti.jsx'
import Anh_suu from './trang/trang_suu.jsx'
import Anh_dan from './trang/trang_dan.jsx'
import Anh_mao from './trang/trang_mao.jsx'
import Anh_thin from './trang/trang_thin.jsx'
import Anh_ty from './trang/trang_ty.jsx'
import Anh_ngo from './trang/trang_ngo.jsx'
import Anh_mui from './trang/trang_mui.jsx'
function APP(){
    const {users,setUsers} = useContext(UserContext);
    return(
        <Routes>
                <Route path='/' element={<Dang_nhap />} />
                <Route path='/admin' element={<Admin_Page />} />
                <Route path='/QL1' element={<QL3 />} />
                <Route path='/user3' element={<UserDashboard />} />
                <Route path='/user1' element={<User/>} />
                <Route path='/QL2' element={<QuanLy users={users} setUsers={setUsers} group="group1" />} />
                <Route path='/1' element={< Anh_ti/>} />
                <Route path='/2' element={< Anh_suu/>} />
                <Route path='/3' element={< Anh_dan/>} />
                <Route path='/4' element={< Anh_mao/>} />
                <Route path='/5' element={< Anh_thin/>} />
                <Route path='/6' element={< Anh_ty/>} />
                <Route path='/7' element={< Anh_ngo/>} />
                <Route path='/8' element={< Anh_mui/>} />
                <Route path='/9' element={< Anh_Khi/>} />
                <Route path='/10' element={< Anh_Ga/>} />
                <Route path='/11' element={< Anh_Cho/>} />
                <Route path='/12' element={< Anh_Heo/>} />
        </Routes>
    );
}

export default APP;