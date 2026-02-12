import {createContext, useState, useEffect} from 'react';

export const UserContext = createContext();

export const UserProvider = ({children}) => {
    // ✅ Dữ liệu users ban đầu
    const initialUsers = [
    { id: 1, name: "Trần Ngọc", email: "ngoctran@gmail.com", role: "Admin", joinDate: "2025-12-15", allowed: [] },
    { id: 2, name: "Lê Hoàng", email: "lehoang@gmail.com", role: "user1", joinDate: "2025-12-15", allowed: [] },
    { id: 3, name: "Phạm Mai", email: "phammai@gmail.com", role: "user2", joinDate: "2026-01-10", allowed: [] },
    { id: 4, name: "Võ Khánh", email: "vokhanh@gmail.com", role: "mana1", joinDate: "2026-01-08", allowed: [] },
    { id: 5, name: "Nguyễn Duy", email: "nguyenduy@gmail.com", role: "user3", joinDate: "2025-01-10", allowed: [] },
    { id: 6, name: "Đỗ Minh", email: "dominh@gmail.com", role: "mana2", joinDate: "2026-01-20", allowed: [] },
    { id: 7, name: "Bùi Tuấn", email: "buituan@gmail.com", role: "mana2", joinDate: "2026-02-05", allowed: [] },
    { id: 8, name: "Hoàng Mai", email: "hoangmai@gmail.com", role: "user1", joinDate: "2026-02-10", allowed: [] },
    { id: 9, name: "Lý Thái", email: "lythai@gmail.com", role: "user2", joinDate: "2026-02-12", allowed: [] },
    { id: 10, name: "Trịnh Hà", email: "trinhha@gmail.com", role: "user3", joinDate: "2026-02-15", allowed: [] },
    { id: 11, name: "Dương Nam", email: "duongnam@gmail.com", role: "user3", joinDate: "2026-02-18", allowed: [] },
    { id: 12, name: "Tô Nguyệt", email: "tonguyet@gmail.com", role: "Admin", joinDate: "2026-02-20", allowed: [] },
    { id: 13, name: "Lâm Nhi", email: "lamnhi@gmail.com", role: "user1", joinDate: "2026-02-22", allowed: [] },
    { id: 14, name: "Kiều Trinh", email: "kieutrinh@gmail.com", role: "user2", joinDate: "2026-02-25", allowed: [] },
    { id: 15, name: "Phan Đức", email: "phanduc@gmail.com", role: "mana2", joinDate: "2026-02-28", allowed: [] }
];


const accounts = [
    { email: "ngoctran@gmail.com", password: "admin123" },
    { email: "lehoang@gmail.com", password: "hoang456" },
    { email: "phammai@gmail.com", password: "mai789" },
    { email: "vokhanh@gmail.com", password: "khanh321" },
    { email: "nguyenduy@gmail.com", password: "duy654" },
    { email: "dominh@gmail.com", password: "minh123" },
    { email: "buituan@gmail.com", password: "tuan456" },
    { email: "hoangmai@gmail.com", password: "mai111" },
    { email: "lythai@gmail.com", password: "thai222" },
    { email: "trinhha@gmail.com", password: "ha333" },
    { email: "duongnam@gmail.com", password: "nam444" },
    { email: "tonguyet@gmail.com", password: "nguyet555" },
    { email: "lamnhi@gmail.com", password: "nhi666" },
    { email: "kieutrinh@gmail.com", password: "trinh777" },
    { email: "phanduc@gmail.com", password: "duc888" }
];

    // ✅ Khởi tạo users từ localStorage HOẶC dùng initialUsers
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('users');
        return savedUsers ? JSON.parse(savedUsers) : initialUsers;
    });
    
    
    // ✅ Khởi tạo currentUser từ localStorage
    const [user, setCurrentUser] = useState(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // ✅ Lưu users vào localStorage mỗi khi thay đổi
    useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users]);

    // ✅ Lưu currentUser vào localStorage mỗi khi thay đổi
    useEffect(() => {
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [user]);

    // ✅ Custom setUsers để đảm bảo tạo deep copy
    const updateUsers = (newUsersOrUpdater) => {
        if (typeof newUsersOrUpdater === 'function') {
            setUsers(prevUsers => {
                const updated = newUsersOrUpdater(prevUsers);
                // Tạo deep copy để tránh reference issues
                return JSON.parse(JSON.stringify(updated));
            });
        } else {
            // Tạo deep copy
            setUsers(JSON.parse(JSON.stringify(newUsersOrUpdater)));
        }
    };

    const deleteUser = (emailToDelete) => {
        setUsers(users.filter(user => user.email !== emailToDelete));
    };

    return (
        <UserContext.Provider value={{
            users, 
            user, 
            setCurrentUser, 
            accounts, 
            setUsers: updateUsers, 
            deleteUser
        }}>
            {children}
        </UserContext.Provider>
    );
}




