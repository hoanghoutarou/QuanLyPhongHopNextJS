import { useState, useEffect } from 'react';

const BookingFormUpdate = ({ booking, onUpdate, onCancel }) => {
  const [updatedBooking, setUpdatedBooking] = useState({
    bookingId: '',
    bookingName: '',
    capacity: '',
    status: ''
  });

  useEffect(() => {
    if (booking) {
      setUpdatedBooking({
        bookingId: booking.bookingId || '',
        bookingName: booking.bookingName || '',
        capacity: booking.capacity || '',
        status: booking.status || 'available'
      });
    }
  }, [booking]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUpdatedBooking({ ...updatedBooking, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !updatedBooking.bookingName.trim() ||
      Number(updatedBooking.capacity) <= 0
    ) {
      alert('Vui lòng nhập tên booking và sức chứa hợp lệ');
      return;
    }

    try {
      // Giữ lại bookingId cũ khi cập nhật
      await onUpdate({ ...updatedBooking, bookingId: booking.bookingId });
      onCancel();
    } catch (error) {
      alert('Cập nhật booking thất bại!');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='update-form w-full justify-items-center'
    >
      <div className='form-group mb-5 w-4/6'>
        <input
          name='bookingId'
          className='h-8 w-full border-b'
          value={updatedBooking.bookingId}
          readOnly
        />
      </div>
      <div className='form-group mb-5 w-4/6'>
        <input
          type='text'
          name='bookingName'
          placeholder='Enter Booking Name'
          value={updatedBooking.bookingName}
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
          value={updatedBooking.capacity}
          onChange={handleChange}
          className='form-control h-8 w-full border-b'
          min='1'
          required
        />
      </div>

      <div className='form-group mb-5 w-4/6'>
        <select
          name='status'
          value={updatedBooking.status}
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

export default BookingFormUpdate;
