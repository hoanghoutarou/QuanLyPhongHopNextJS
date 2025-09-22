'use client';
import { useState, useEffect } from 'react';
import BookingService from '../../service/Booking';
import BookingFormAdd from './BookingFormAdd';
import BookingFormUpdate from './BookingFormUpdate';
import Pagination from '../Pagination';

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFormAdd, setShowFormAdd] = useState(false);
  const [showFormUpdate, setShowFormUpdate] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // hàm lấy bookingId tiếp theo
  const getNextBookingId = () => {
    if (bookings.length === 0) return 'p101';
    const bookingNumbers = bookings
      .map((booking) => {
        // Chỉ xử lý các bookingId có định dạng 'p' + số
        if (
          typeof booking.bookingId === 'string' &&
          booking.bookingId.startsWith('p')
        ) {
          // Lấy phần số và chuyển sang integer, radix 10 để đảm bảo hệ thập phân
          return parseInt(booking.bookingId.slice(1), 10);
        }
        return null;
      })
      .filter((id) => id !== null && !isNaN(id)); // Lọc ra các giá trị không hợp lệ

    if (bookingNumbers.length === 0) return 'p101'; // Nếu không có id hợp lệ nào, bắt đầu từ p101

    const maxId = Math.max(...bookingNumbers, 100); // Tìm id lớn nhất, bắt đầu so sánh từ 100
    return `p${maxId + 1}`; // Trả về id tiếp theo
  };

  useEffect(() => {
    getAllBookings();
  }, []);

  const getAllBookings = () => {
    BookingService.getAllBookings()
      .then((response) => {
        setBookings(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // sửa lại hàm addBooking
  const addBooking = (bookingData) => {
    const newBooking = {
      ...bookingData,
      BookingId: getNextBookingId() // tự sinh ID
    };

    BookingService.addBooking(newBooking)
      .then((response) => {
        getAllBookings();
        setShowFormAdd(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  // sửa lại hàm updateBooking<BookingService className="updateBooking"></BookingService>
  const updateBooking = (id, bookingData) => {
    BookingService.updateBooking(id, bookingData)
      .then((response) => {
        getAllBookings();
        setShowFormUpdate(false);
        setSelectedBooking(null); // đóng form và clear phòng chọn
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteBooking = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa?')) {
      BookingService.deleteBooking(id)
        .then(() => getAllBooking())
        .catch((err) => console.log(err));
    }
  };

  const filteredBooking = bookings.filter(
    (booking) =>
      booking.bookingName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterStatus === 'all' || booking.status === filterStatus)
  );

  const paginatedBookings = filteredBooking.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalPages = Math.ceil(filteredBooking.length / pageSize);

  return (
    <>
      <div className='container mx-auto p-2'>
        {/* Header */}
        <header className='mb-4 border-b'>
          <div className='flex items-center justify-between'>
            <div>
              <h2 className='mb-3 text-3xl font-bold tracking-tight'>
                Danh sách phòng Boooking
              </h2>
              <p className='mb-3 text-sm text-gray-300'>
                Quản lý danh sách phòng Booking
              </p>
            </div>
            <button
              className='rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700'
              onClick={() => setShowFormAdd(true)}
            >
              + Thêm booking mới
            </button>
          </div>
        </header>

        {/* Tools */}
        <div className='mb-4 flex gap-4'>
          <input
            type='text'
            placeholder='Tìm kiếm booking...'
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
            <option value='available'>Available</option>
            <option value='booked'>Booked</option>
            <option value='maintenance'>Maintenance</option>
          </select>
        </div>

        {/* Table */}
        <div className='overflow-x-auto'>
          <table className='w-full table-auto border-separate overflow-hidden rounded-lg border shadow-sm'>
            <thead>
              <tr>
                <th className='border px-4 py-2'>Booking ID</th>
                <th className='border px-4 py-2'>Booking Name</th>
                <th className='border px-4 py-2'>Capacity</th>
                <th className='border px-4 py-2'>Status</th>
                <th className='w-40 border px-4 py-2 text-center'>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedBookings.length > 0 ? (
                paginatedBookings.map((booking) => (
                  <tr key={booking.id} className='hover:bg-gray-800'>
                    <td className='border px-4 py-2'>{booking.bookingId}</td>
                    <td className='border px-4 py-2'>{booking.bookingName}</td>
                    <td className='border px-4 py-2'>{booking.capacity}</td>
                    <td className='border px-4 py-2'>{booking.status}</td>
                    <td className='border px-4 py-2 text-center'>
                      <div className='flex justify-center gap-2'>
                        <button
                          className='rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600'
                          onClick={() => {
                            setSelectedBooking(booking);
                            setShowFormUpdate(true);
                          }}
                        >
                          Sửa
                        </button>
                        <button
                          className='rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600'
                          onClick={() => deleteBooking(booking.id)}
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
                <h3 className='text-lg font-bold'>Thêm booking mới</h3>
                <button onClick={() => setShowFormAdd(false)}>&times;</button>
              </div>
              <BookingFormAdd
                onSave={addBooking}
                defaultBookingId={getNextBookingId()}
              />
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
              <BookingFormUpdate
                booking={selectedBooking}
                onUpdate={(data) => updateBooking(selectedBooking.id, data)}
                onCancel={() => setShowFormUpdate(false)}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
