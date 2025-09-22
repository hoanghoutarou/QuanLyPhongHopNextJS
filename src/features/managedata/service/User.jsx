import axios from 'axios';

// xác định API URL của phong Room
const API_URL_User = 'http://localhost:3001/User';

class UserService {
  // lấy tất cả danh sách user
  getAllUsers() {
    return axios.get(API_URL_User);
  }

  // thêm user mới
  addUser(userData) {
    return axios.post(API_URL_User, userData);
  }

  // lấy thông tin user theo ID
  getUserID(id) {
    return axios.get(`${API_URL_User}/${id}`);
  }

  // cập nhật thông tin user
  updateUser(id, userData) {
    return axios.put(`${API_URL_User}/${id}`, userData);
  }

  // xóa user theo ID
  deleteUser(id) {
    return axios.delete(`${API_URL_User}/${id}`);
  }
}
export default new UserService();
