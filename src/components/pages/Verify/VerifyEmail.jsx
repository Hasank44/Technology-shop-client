import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import api from 'axios';

const VerifyEmail = () => {
    const api_url = import.meta.env.VITE_API_URL;

    const token = useParams();
    const [status, setStatus] = useState('Verifying...');
    const navigate = useNavigate();
    const verifyEmail = async () => {
        try {
            const res = await api.post(`${api_url}/v1/users/verify`, {},
                {
                    headers: {
                        Authorization: `Bearer ${token.token}`
                    }
                }
            );
            if (res.data.success) {
                setStatus('✅ Email Verify Success');
                setTimeout(() => {
                    navigate('/user/login');
                }, 1500);
            };
        } catch (error) {
            console.log(error);
            setStatus('❌ Email Verify Failed')
        };
    };

    useEffect(() => {
        verifyEmail();
    },[token])

  return (
    <div className='w-full h-[760px] relative bg-gray-200 overflow-hidden'>
          <div className='min-h-screen items-center justify-center flex'>
              <div className='w-[90%] max-w-md rounded-xl text-center shadow-md p-5 '>
                  <h2 className='text-xl font-semibold text-gray-800'>{status}</h2>
              </div>
          </div>
    </div>
  )
}

export default VerifyEmail;