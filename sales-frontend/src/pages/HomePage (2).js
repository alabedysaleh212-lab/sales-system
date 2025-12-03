import React, { useContext } from 'react';
import { UserContext } from '../UserContext';

function HomePage() {
  const { user } = useContext(UserContext);

  if (!user) {
    return <p>الرجاء تسجيل الدخول...</p>;
  }

  return (
    <div>
      <h1>مرحباً، {user.username}</h1>
      <p>هذه الصفحة الرئيسية بعد تسجيل الدخول.</p>
    </div>
  );
}

export default HomePage;
