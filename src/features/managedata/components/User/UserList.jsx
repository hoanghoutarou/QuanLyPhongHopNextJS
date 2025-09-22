'use client';
import { useState, useEffect } from 'react';
import UserService from '../../service/User';
import UserFormAdd from './UserFormAdd';
import UserFormUpdate from './UserFormUpdate';
import Pagination from '../Pagination';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFormAdd, setShowFormAdd] = useState(false);
  const [showFormUpdate, setShowFormUpdate] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // hàm lấy userId tiếp theo
  const getNextUserId = () => {
    if (users.length === 0) return 'u101';
    const userNumbers = users
      .map((user) => {
        // Chỉ xử lý các userId có định dạng 'p' + số
        if (typeof user.userId === 'string' && user.userId.startsWith('p')) {
          // Lấy phần số và chuyển sang integer, radix 10 để đảm bảo hệ thập phân
          return parseInt(user.userId.slice(1), 10);
        }
        return null;
      })
      .filter((id) => id !== null && !isNaN(id)); // Lọc ra các giá trị không hợp lệ

    if (userNumbers.length === 0) return 'u101'; // Nếu không có id hợp lệ nào, bắt đầu từ u101

    const maxId = Math.max(...userNumbers, 100); // Tìm id lớn nhất, bắt đầu so sánh từ 100
    return `p${maxId + 1}`; // Trả về id tiếp theo
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const getAllUsers = () => {
    UserService.getAllUsers()
      .then((response) => {
        setUsers(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // sửa lại hàm addUser
  const addUser = (userData) => {
    const newuser = {
      ...userData,
      userId: getNextUserId() // tự sinh ID
    };

    UserService.addUser(newuser)
      .then((response) => {
        getAllUsers();
        setShowFormAdd(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  // sửa lại hàm updateuser
  const updateUser = (id, userData) => {
    UserService.updateUser(id, userData)
      .then((response) => {
        getAllUsers();
        setShowFormUpdate(false);
        setSelectedBooking(null); // đóng form và clear phòng chọn
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteUser = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa?')) {
      UserService.deleteUser(id)
        .then(() => getAllUsers())
        .catch((err) => console.log(err));
    }
  };

  const filteredusers = users.filter(
    (user) =>
      user.userName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterStatus === 'all' || user.status === filterStatus)
  );

  const paginatedusers = filteredusers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalPages = Math.ceil(filteredusers.length / pageSize);

  return (
    <>
      <div className='container mx-auto p-2'>
        {/* Header */}
        <header className='mb-4 border-b'>
          <div className='flex items-center justify-between'>
            <div>
              <h2 className='mb-3 text-3xl font-bold tracking-tight'>
                Danh sách user
              </h2>
              <p className='mb-3 text-sm text-gray-300'>
                Quản lý danh sách user
              </p>
            </div>
            <button
              className='rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700'
              onClick={() => setShowFormAdd(true)}
            >
              + Thêm phòng user
            </button>
          </div>
        </header>

        {/* Tools */}
        <div className='mb-4 flex gap-4'>
          <input
            type='text'
            placeholder='Tìm kiếm user...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-1/2 rounded-lg border px-4 py-2'
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className='rounded-lg border bg-black px-4 py-2'
          >
            <option value='all'>Tất cả trạng thái</option>
            <option value='available'>Online</option>
            <option value='booked'>Offline</option>
          </select>
        </div>

        {/* Table */}
        <div className='overflow-x-auto'>
          <table className='w-full table-auto border-separate overflow-hidden rounded-lg border shadow-sm'>
            <thead>
              <tr>
                <th className='border px-4 py-2'>user ID</th>
                <th className='border px-4 py-2'>user Name</th>
                <th className='border px-4 py-2'>passworld</th>
                <th className='border px-4 py-2'>full name</th>
                <th className='border px-4 py-2'>telephone</th>
                <th className='border px-4 py-2'>email</th>
                <th className='border px-4 py-2'>address</th>
                <th className='border px-4 py-2'>phong ban</th>
                <th className='border px-4 py-2'>role</th>
                <th className='border px-4 py-2'>Status</th>
                <th className='w-40 border px-4 py-2 text-center'>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedusers.length > 0 ? (
                paginatedusers.map((user) => (
                  <tr key={user.id} className='hover:bg-gray-800'>
                    <td className='border px-4 py-2'>{user.userId}</td>
                    <td className='border px-4 py-2'>{user.userName}</td>
                    <td className='border px-4 py-2'>{user.passworld}</td>
                    <td className='border px-4 py-2'>{user.fullName}</td>
                    <td className='border px-4 py-2'>{user.telephone}</td>
                    <td className='border px-4 py-2'>{user.email}</td>
                    <td className='border px-4 py-2'>{user.address}</td>
                    <td className='border px-4 py-2'>{user.phongban}</td>
                    <td className='border px-4 py-2'>{user.role}</td>
                    <td className='border px-4 py-2'>{user.status}</td>
                    <td className='border px-4 py-2 text-center'>
                      <div className='flex justify-center gap-2'>
                        <button
                          className='rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600'
                          onClick={() => {
                            setSelectedBooking(user);
                            setShowFormUpdate(true);
                          }}
                        >
                          Sửa
                        </button>
                        <button
                          className='rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600'
                          onClick={() => deleteUser(user.id)}
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='5' className='py-4 text-center text-gray-500'>
                    Không có phòng nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <Pagination
            currentPage={currentPage}
            totalPage={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>

        {/* Modal thêm phòng */}
        {showFormAdd && (
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/80'>
            <div className='relative z-60 w-3/6 rounded-lg bg-gray-800 p-2 shadow-lg'>
              <div className='mb-4 flex items-center justify-between border-b p-2'>
                <h3 className='text-lg font-bold'>Thêm phòng mới</h3>
                <button onClick={() => setShowFormAdd(false)}>&times;</button>
              </div>
              <UserFormAdd onSave={addUser} defaultUserId={getNextUserId()} />
            </div>
          </div>
        )}
        {/* Modal cập nhật phòng */}
        {showFormUpdate && selectedBooking && (
          <div className='fixed inset-0 flex items-center justify-center bg-black/80'>
            <div className='w-3/6 rounded-lg bg-gray-800 p-6 shadow-lg'>
              <div className='mb-4 flex items-center justify-between border-b p-2'>
                <h3 className='text-lg font-bold'>Cập nhật thông tin</h3>
                <button onClick={() => setShowFormUpdate(false)}>
                  &times;
                </button>
              </div>
              <UserFormUpdate
                user={selectedBooking}
                onUpdate={(data) => updateUser(selectedBooking.id, data)}
                onCancel={() => setShowFormUpdate(false)}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
