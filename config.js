// วาง firebaseConfig ของคุณที่นี่ที่เดียว (ใช้ร่วมกันทั้ง index.html และ admin.html)
export const firebaseConfig = {
  apiKey: "AIzaSyA2E1plBp1pkJnpp9Ya6Oxi4yeUIOTc6lU",
  authDomain: "group-chat-e9be4.firebaseapp.com",
  projectId: "group-chat-e9be4",
  storageBucket: "group-chat-e9be4.firebasestorage.app",
  messagingSenderId: "1015995785923",
  appId: "1:1015995785923:web:2ae4e17abdb2055ff9f876"
};

// ค่าเริ่มต้นของห้อง (ใช้เมื่อยังไม่เคยบันทึกจากหลังบ้าน)
export const DEFAULTS = {
  title: "ห้องคุยรวม",
  announcement: "",
  accent: "#2f45c5",
  maxLen: 500,
  cooldown: 1,
  locked: false,
  bannedWords: []
};
