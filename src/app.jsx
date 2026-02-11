import {Routes, Route} from 'react-router-dom';
import Dang_nhap from './trang_chu.jsx';
import Admin_Page from './adminPage.jsx';
import QL3 from './QL3.jsx';
import UserDashboard from './UserDashboard.jsx';
import User from './user.jsx';
import { UserContext } from "./UserContext.jsx";
import { useContext } from "react";
import QuanLy from './quanly.jsx';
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
        </Routes>
    );
}

export default APP;