'use client';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Link from 'next/link'; // 👈 thêm dòng này

export default function MeetingLayout() {
  const [meeting, setMeeting] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/meeting')
      .then((res) => {
        console.log('Dữ liệu trả về', res.data);
        setMeeting(res.data);
      })
      .catch((err) => console.log('Lỗi API', err));
  }, []);

  return (
    <div
      className='row row-cols-1 row-cols-md-3 g-4'
      style={{ padding: '20px' }}
    >
      {meeting.map((item, index) => (
        <div className='col' key={index}>
          <Card
            style={{ borderRadius: '12px', height: '100%' }}
            className='shadow-sm'
          >
            <Card.Img
              variant='top'
              src={item.image}
              style={{ height: '200px', objectFit: 'cover' }}
            />
            <Card.Body>
              <Card.Title>{item.roomId}</Card.Title>
              <Card.Text>{item.note}</Card.Text>

              {/* 👇 nút chuyển sang trang chi tiết */}
              <Link href={`/room/${item.roomId}`}>
                <Button variant='primary'>Chi tiết</Button>
              </Link>
            </Card.Body>
          </Card>
        </div>
      ))}
    </div>
  );
}
