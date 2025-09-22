import axios from 'axios';

// xác định API URL của phong Room
const API_URL_Booking = 'http://localhost:3001/Booking';

class BookingService {
  // lấy tất cả danh sách booking
  getAllBookings() {
    return axios.get(API_URL_Booking);
  }

  // thêm booking mới
  addBooking(bookingData) {
    return axios.post(API_URL_Booking, bookingData);
  }

  // lấy tông tin booking theo ID
  getBookingID(id) {
    return axios.get(`${API_URL_Booking}/${id}`);
  }

  // cập nhật thông tin booking
  updateBooking(id, bookingData) {
    return axios.put(`${API_URL_Booking}/${id}`, bookingData);
  }

  // xóa booking theo ID
  deleteBooking(id) {
    return axios.delete(`${API_URL_Booking}/${id}`);
  }
}
export default new BookingService();
