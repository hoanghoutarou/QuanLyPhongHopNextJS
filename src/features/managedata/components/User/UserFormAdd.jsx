import { useState } from 'react';

const UserFormAdd = ({ onSave, defaultUserId }) => {
  const [newUser, setNewUser] = useState({
    userId: '',
    userName: '',
    passworld: '',
    fullName: '',
    telephone: '',
    email: '',
    address: '',
    phongban: '',
    role: '',
    status: 'online'
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    // kiểm tra thông tin đầu vào
    if (
      !newUser.userName ||
      !newUser.passworld ||
      !newUser.fullName ||
      !newUser.telephone ||
      !newUser.address ||
      !newUser.phongban ||
      !newUser.role
    ) {
      alert('Vui lòng nhập đầy đủ thông tin và sức chứa hợp lệ');
      return;
    }

    // set userId từ defaultUserId
    const userToSave = { ...newUser, userId: defaultUserId };

    onSave(userToSave);
    alert('Thêm phòng thành công');

    setNewUser({
      userId: '',
      userName: '',
      passworld: '',
      fullName: '',
      telephone: '',
      email: '',
      address: '',
      phongban: '',
      role: '',
      status: 'online'
    });
  };

  return (
    <div className='container flex items-center justify-center bg-gray-800'>
      <form onSubmit={handleSubmit} className='w-full justify-items-center'>
        <div className='mt-3 mb-3 w-4/6'>
          <input
            type='text'
            className='h-8 w-full border-b'
            value={defaultUserId}
            readOnly
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter user name'
            value={newUser.userName}
            onChange={(e) =>
              setNewUser({ ...newUser, userName: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b'
            placeholder='Enter passworld'
            value={newUser.passworld}
            onChange={(e) =>
              setNewUser({ ...newUser, passworld: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter full name'
            value={newUser.fullName}
            onChange={(e) =>
              setNewUser({ ...newUser, fullName: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter telephone'
            value={newUser.telephone}
            onChange={(e) =>
              setNewUser({ ...newUser, telephone: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter email'
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter address'
            value={newUser.address}
            onChange={(e) =>
              setNewUser({ ...newUser, address: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter phong ban'
            value={newUser.phongban}
            onChange={(e) =>
              setNewUser({ ...newUser, phongban: e.target.value })
            }
          />
        </div>
        <div className='mb-5 w-4/6'>
          <input
            type='text'
            className='form-control h-8 w-full border-b text-white'
            placeholder='Enter role'
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
          />
        </div>
        <div className='mb-5 w-4/6'>
          <select
            className='form-control h-8 border bg-gray-800'
            value={newUser.status}
            onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
          >
            <option value='online'>Online</option>
            <option value='ofline'>Offline</option>
          </select>
        </div>
        <div>
          <button type='submit' className='btn btn-primary mb-3'>
            Save User
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserFormAdd;
