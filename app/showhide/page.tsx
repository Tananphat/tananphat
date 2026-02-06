"use client";
import { useState } from "react";

function ShowHidePage() {
    const [isVisible, setIsVisible] = useState(false);
    return (
        <div>
            <div className="text-center mt-6 p-4">
                <h1 className="text-3xl">แสดง/ซ่อน</h1>
                <div className="flex justify-center mt-5">
                    <button className="p-8 text-2xl bg-blue-500 rounded-lg cursor-pointer" onClick={() => setIsVisible(!isVisible)}>แสดง/ซ่อน</button>

                </div>
                {isVisible && <div className="mt-5 p-4 bg-gray-200 rounded-lg">ข้อความที่ถูกซ่อน/แสดง</div>}
            </div>
        </div>
    )
};




export default ShowHidePage;