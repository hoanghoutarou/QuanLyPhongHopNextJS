import { useState } from 'react';

const RoomFormAdd = ({ onSave, defaultRoomId }) => {
  const [newRoom, setNewRoom] = useState({
    roomId: '',
    roomName: '',
    capacity: '',
    status: 'available'
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    // kiểm tra thông tin đầu vào
    if (
      !newRoom.roomName ||
      !newRoom.capacity ||
      Number(newRoom.capacity) <= 0
    ) {
      alert('Vui lòng nhập đầy đủ thông tin và sức chứa hợp lệ');
      return;
    }

    // set roomId từ defaultRoomId
    const roomToSave = { ...newRoom, roomId: defaultRoomId };

    onSave(roomToSave);
    alert('Thêm phòng thành công');

    setNewRoom({
      roomId: '',
      roomName: '',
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
            value={defaultRoomId}
            readOnly
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter room name'
            value={newRoom.roomName}
            onChange={(e) =>
              setNewRoom({ ...newRoom, roomName: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='number'
            className='form-control h-8 w-full border-b'
            placeholder='Enter capacity'
            value={newRoom.capacity}
            onChange={(e) =>
              setNewRoom({ ...newRoom, capacity: e.target.value })
            }
            min='1'
          />
        </div>
        <div className='mb-5 w-4/6'>
          <select
            className='form-control h-8 border bg-gray-800'
            value={newRoom.status}
            onChange={(e) => setNewRoom({ ...newRoom, status: e.target.value })}
          >
            <option value='available'>Available</option>
            <option value='unavailable'>Unavailable</option>
            <option value='maintenance'>Maintenance</option>
          </select>
        </div>
        <div>
          <button type='submit' className='btn btn-primary mb-3'>
            Save Room
          </button>
        </div>
      </form>
    </div>
  );
};

export default RoomFormAdd;
