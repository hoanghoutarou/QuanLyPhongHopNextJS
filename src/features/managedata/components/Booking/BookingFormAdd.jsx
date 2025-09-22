import { useState } from 'react';

const BookingFormAdd = ({ onSave, defaultBookingId }) => {
  const [newBooking, setNewBooking] = useState({
    bookingId: '',
    bookingName: '',
    capacity: '',
    status: 'available'
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    // kiểm tra thông tin đầu vào
    if (
      !newBooking.bookingName ||
      !newBooking.capacity ||
      Number(newBooking.capacity) <= 0
    ) {
      alert('Vui lòng nhập đầy đủ thông tin và sức chứa hợp lệ');
      return;
    }

    // set bookingId từ defaultBookingId
    const bookingToSave = { ...newBooking, bookingId: defaultBookingId };

    onSave(bookingToSave);
    alert('Thêm booking thành công');

    setNewBooking({
      bookingId: '',
      bookingName: '',
      capacity: '',
      status: 'available'
    });
  };

  return (
    <div className='container flex items-center justify-center bg-gray-800'>
      <form onSubmit={handleSubmit} className='w-full justify-items-center'>
        <div className='mt-3 mb-3 w-4/6'>
          <input
            type='text'
            className='h-8 w-full border-b'
            value={defaultBookingId}
            readOnly
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter booking name'
            value={newBooking.bookingName}
            onChange={(e) =>
              setNewBooking({ ...newBooking, bookingName: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='number'
            className='form-control h-8 w-full border-b'
            placeholder='Enter capacity'
            value={newBooking.capacity}
            onChange={(e) =>
              setNewBooking({ ...newBooking, capacity: e.target.value })
            }
            min='1'
          />
        </div>
        <div className='mb-5 w-4/6'>
          <select
            className='form-control h-8 border bg-gray-800'
            value={newBooking.status}
            onChange={(e) =>
              setNewBooking({ ...newBooking, status: e.target.value })
            }
          >
            <option value='available'>Available</option>
            <option value='unavailable'>Unavailable</option>
            <option value='maintenance'>Maintenance</option>
          </select>
        </div>
        <div>
          <button type='submit' className='btn btn-primary mb-3'>
            Save Booking
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingFormAdd;
