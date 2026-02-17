"use client";
import { useState } from "react";
import Image from "next/image";
import logoImg from "@/assets/images/logo.png";
import Footer from "@/components/Footer";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  // สร้าง state สำหรับเก็บค่าที่ผู้ใช้กรอก
  const [secureCode, setSecureCode] = useState("");
  // ฟังก์ชันสำหรับจัดการเมื่อผู้ใช้คลิกปุ่ม
  const handleAccessclick = () => {
    // validate secure input
    if (secureCode.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: " คำเตือน",
        text: "กรุณากรอก Secure code",
        confirmButtonText: "ตกลง",
        cancelButtonColor: "#d33",
      });
      return;
    }
    // ตรวจสอบว่า secure code ถูกต้องหรือไม่
    if (secureCode.toLowerCase() === "admin123") {
      router.push("/showalltask");
    } else {
      Swal.fire({
        icon: "warning",
        title: " คำเตือน",
        text: "Secure code ไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        cancelButtonColor: "#d33",
      });
    }
  };
  return (
    <div
      className="mt-10 border-2 border-gray-300 rounded-md
                    shadow-md w-3/5 mx-auto flex flex-col items-center p-10"
    >
      <Image src={logoImg} alt="Logo" width={150} height={150} />
      <h1 className="text-3xl text-blue-700 font-bold mt-5">Manage task App</h1>
      <input
        type="text"
        placeholder="Secure code"
        className="mt-5 p-2 rounded-md border-2 border-gray-300"
        value={secureCode}
        onChange={(e) => setSecureCode(e.target.value)}
      />
      <button
        className="mt-5 p-2 rounded w-1/2 bg-blue-700 text-white
                        hover:bg-orange-700"
        onClick={handleAccessclick}
      >
        เข้าใช้งาน
      </button>

      <Footer />
    </div>
  );
}
