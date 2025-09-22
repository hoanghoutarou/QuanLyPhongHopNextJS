import { useState, useEffect } from 'react';

const UserFormUpdate = ({ user, onUpdate, onCancel }) => {
  const [updatedUser, setUpdatedUser] = useState({
    userId: '',
    userName: '',
    capacity: '',
    status: ''
  });

  useEffect(() => {
    if (user) {
      setUpdatedUser({
        userId: user.userId || '',
        userName: user.userName || '',
        capacity: user.capacity || '',
        status: user.status || 'available'
      });
    }
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUpdatedUser({ ...updatedUser, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!updatedUser.userName.trim() || Number(updatedUser.capacity) <= 0) {
      alert('Vui lòng nhập tên phòng và sức chứa hợp lệ');
      return;
    }

    try {
      // Giữ lại userId cũ khi cập nhật
      await onUpdate({ ...updatedUser, userId: user.userId });
      onCancel();
    } catch (error) {
      console.log(error);
      alert('Cập nhật phòng thất bại!', error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='update-form w-full justify-items-center'
    >
      <div className='form-group mb-5 w-4/6'>
        <input
          name='userId'
          className='h-8 w-full border-b'
          value={updatedUser.userId}
          readOnly
        />
      </div>
      <div className='form-group mb-5 w-4/6'>
        <input
          type='text'
          name='userName'
          placeholder='Enter User Name'
          value={updatedUser.userName}
          onChange={handleChange}
          className='form-control h-8 w-full border-b'
          required
        />
      </div>

      <div className='form-group mb-5 w-4/6'>
        <input
          type='number'
          placeholder='Enter Capacity'
          name='capacity'
          value={updatedUser.capacity}
          onChange={handleChange}
          className='form-control h-8 w-full border-b'
          min='1'
          required
        />
      </div>

      <div className='form-group mb-5 w-4/6'>
        <select
          name='status'
          value={updatedUser.status}
          onChange={handleChange}
          className='form-control border'
        >
          <option value='available'>Available</option>
          <option value='unavailable'>Unavailable</option>
          <option value='maintenance'>Maintenance</option>
        </select>
      </div>

      <div className='form-actions'>
        <button type='submit' className='btn btn-primary'>
          Cập nhật
        </button>
        <button
          type='button'
          className='btn btn-secondary ml-3'
          onClick={onCancel}
        >
          Hủy
        </button>
      </div>
    </form>
  );
};

export default UserFormUpdate;
