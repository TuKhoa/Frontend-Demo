import {createContext, useState, useEffect} from 'react';

export const UserContext = createContext();

export const UserProvider = ({children}) => {

    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('allUsers');
        if (savedUsers) {
            return JSON.parse(savedUsers);
        }
        return [
            { id: 1, name: "Trần Ngọc", email: "ngoctran@gmail.com", role: "Admin", joinDate: "2025-12-15", allowed: [] },
            { id: 2, name: "Lê Hoàng", email: "lehoang@gmail.com", role: "user1", joinDate: "2025-12-15", allowed: [] },
            { id: 3, name: "Phạm Mai", email: "phammai@gmail.com", role: "user2", joinDate: "2026-01-10", allowed: [] },
            { id: 4, name: "Võ Khánh", email: "vokhanh@gmail.com", role: "mana1", joinDate: "2026-01-08", allowed: [] },
            { id: 5, name: "Nguyễn Duy", email: "nguyenduy@gmail.com", role: "user3", joinDate: "2025-01-10", allowed: [] },
            { id: 6, name: "Đỗ Minh", email: "dominh@gmail.com", role: "mana2", joinDate: "2026-01-20", allowed: [] },
            { id: 7, name: "Bùi Tuấn", email: "buituan@gmail.com", role: "mana2", joinDate: "2026-02-05", allowed: [] }
        ];
    });
    
    const accounts = [
        { email: "ngoctran@gmail.com", password: "admin123" },
        { email: "lehoang@gmail.com", password: "hoang456" },
        { email: "phammai@gmail.com", password: "mai789" },
        { email: "vokhanh@gmail.com", password: "khanh321" },
        { email: "nguyenduy@gmail.com", password: "duy654" },
        { email: "dominh@gmail.com", password: "minh123" },
        { email: "buituan@gmail.com", password: "tuan456" }
    ];

    const [user, setCurrentUser] = useState(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // Lưu users vào localStorage mỗi khi thay đổi
    useEffect(() => {
        localStorage.setItem('allUsers', JSON.stringify(users));
    }, [users]);

    // FIX: Cập nhật currentUser khi users thay đổi (CHỈ khi user đã login)
    useEffect(() => {
        if (user) {
            const updatedUser = users.find(u => u.id === user.id); // ✅ Dùng id thay vì email
            if (updatedUser) {
                setCurrentUser(updatedUser);
            }
        }
    }, [users]); // ✅ Bỏ user khỏi dependency để tránh loop

    // Lưu currentUser vào localStorage
    useEffect(() => {
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [user]);

    const deleteUser = (emailToDelete) => {
        setUsers(users.filter(user => user.email !== emailToDelete));
    };

    return (
        <UserContext.Provider value={{users, user, setCurrentUser, accounts, setUsers, deleteUser}}>
            {children}
        </UserContext.Provider>
    );
}