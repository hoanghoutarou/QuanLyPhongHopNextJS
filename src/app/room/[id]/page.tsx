'use client';

import { useParams } from 'next/navigation';
import Button from 'react-bootstrap/Button'; // 👈 thêm dòng này

export default function RoomDetailPage() {
  const { id } = useParams();

  const rooms = {
    P101: {
      name: 'Phòng họp P101',
      desc: 'Họp nhóm dự án',
      img: 'https://anviethouse.vn/wp-content/uploads/2020/06/Thiet-ke-phong-hop-hien-dai-1-2.jpg'
    },
    P202: {
      name: 'Phòng họp P202',
      desc: 'Buổi training nội bộ',
      img: 'https://anviethouse.vn/wp-content/uploads/2020/03/phong-hop-hien-dai-3.png'
    },
    P303: {
      name: 'Phòng họp P303',
      desc: 'Họp kín với khách hàng',
      img: 'https://anviethouse.vn/wp-content/uploads/2018/08/Thiet-ke-van-phong-hien-dai-1-6.jpg'
    }
  };

  const room = rooms[id as keyof typeof rooms];

  if (!room) return <div>Không tìm thấy phòng</div>;

  return (
    <div className='p-6'>
      <h1 className='mb-4 text-2xl font-bold'>{room.name}</h1>
      <img src={room.img} alt={room.name} className='mb-4 rounded-lg' />
      <p>{room.desc}</p>

      {/* 👇 Thêm nút đặt phòng ở dưới */}
      <Button
        variant='primary'
        onClick={() => alert(`Đặt phòng ${room.name} thành công!`)}
      >
        Đặt phòng
      </Button>
    </div>
  );
}
