function HomePage() {
  return (
    <div>
      <div className="bg-blue-500 text-black mt-10 p-3 text-center">
        <h1>Welcom to My App</h1>
        <p className="text-lg mt-2">นี่คือเว็ปที่ฉันเขียนเอง</p>
      </div><div className="text-center text-2xl mt-6 text-blue-500">
        <a href="/light">บทเรียนที่ 1 state ของการเปิด / ปิด หลอดไฟ</a>
        <br />
        <a href="/count">บทเรียนที่ 2 state ของการเพิ่มลดตัวเลข</a>
        <br />
        <a href="/jikan">บทเรียนที่ 4 Jikan Anime API</a>
        <br />
        <a href="/new">ทดสอบ New API</a>
        <br />
      </div>
    </div>
  );
}

export default HomePage;