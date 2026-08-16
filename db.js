const VPN_DB_KEY = "vpn_center_db_v2";

const VPN_DB_DEFAULT = {
  meta: {
    siteTitle: "VPN Config Center",
    siteSubtitle: "เลือกเครือข่ายและคัดลอกคอนฟิก",
    expiryAt: "2027-01-06T22:56:32+07:00",
    updatedAt: ""
  },
  networks: {
    ais: {
      key: "ais",
      name: "AIS",
      subtitle: "AIS / AIS PLAY",
      icon: "bx-signal-5",
      color: "#64a70b",
      soft: "#f1f9e8",
      config: "vless://b6a2df96-237e-447d-9955-1c9f10be2a46@aisplay.ais.co.th:80?type=ws&host=d2p4kq2i1dvqq4.cloudfront.net&security=none&path=%2F&encryption=none#%F0%9F%9F%A2AIS%20%40Exp%202027-01-06%2022%3A56%3A32",
      intro: "ต้องสมัครทั้ง 2 โปรเสริมก่อน",
      note: "ตรวจสอบราคาและเงื่อนไขล่าสุดกับ AIS ก่อนสมัคร",
      guideSteps: [
        "สมัครโปรเสริม 128kb โดยคัดลอกรหัสสมัครแล้วกดโทรออก",
        "เลือกสมัคร AISPLAY 1 รายการ: 1 วัน, 7 วัน หรือ 30 วัน",
        "ตรวจสอบว่าอินเทอร์เน็ตของซิมใช้งานได้ตามปกติ",
        "คัดลอกโค้ดเชื่อมต่อ VPN แล้วนำเข้าแอปที่รองรับ"
      ],
      plans: [
        {
          title: "โปรเสริม 128kb",
          code: "*777*7068*123456#",
          price: "33 บาท ไม่รวม VAT / 30 วัน",
          note: "ต้องมีแพ็กเกจอินเทอร์เน็ตของเครือข่ายที่ใช้งานได้ก่อนเชื่อมต่อ VPN"
        },
        {
          title: "AISPLAY 1 วัน",
          code: "*777*7310#",
          price: "9.63 บาท รวม VAT / 1 วัน",
          note: ""
        },
        {
          title: "AISPLAY 7 วัน",
          code: "*777*7311#",
          price: "20.33 บาท รวม VAT / 7 วัน",
          note: ""
        },
        {
          title: "AISPLAY 30 วัน",
          code: "*777*885#",
          price: "63.13 บาท รวม VAT / 30 วัน",
          note: ""
        }
      ]
    },
    true: {
      key: "true",
      name: "TRUE",
      subtitle: "True / Gaming package",
      icon: "bx-game",
      color: "#e11d48",
      soft: "#fff0f3",
      config: "vless://90a66a83-f824-4aad-b67d-727b28c6ebf0@truegame.v2rayboy.win:80?host=general1.6.v2rayboy.win&type=ws&security=none&encryption=none&path=%2F#%F0%9F%94%B4TRUE%20%40Exp%202027-01-06%2022%3A56%3A32",
      intro: "โปรเกมมิ่ง ROV",
      note: "ตรวจสอบชื่อแพ็กเกจ ราคา ภาษี และเงื่อนไขล่าสุดกับ True ก่อนสมัคร",
      guideSteps: [
        "เลือกวิธีสมัคร: กดรหัสโทรออก หรือสมัครผ่าน TrueMoney Topping",
        "สมัครแพ็กเกจและตรวจสอบว่าระบบยืนยันการสมัครเรียบร้อย",
        "ตรวจสอบว่าอินเทอร์เน็ตของซิมใช้งานได้ตามปกติ",
        "คัดลอกโค้ดเชื่อมต่อ VPN แล้วนำเข้าแอปที่รองรับ"
      ],
      plans: [
        {
          title: "สมัครผ่านรหัสโทรออก",
          code: "*900*7765#",
          price: "108 บาท รวมภาษี / 30 วัน",
          note: "หลังสมัครเสร็จให้ตรวจสอบว่าแพ็กเกจทำงานเรียบร้อยก่อนใช้งาน"
        }
      ],
      steps: [
        "เติมเงินเข้าซิมหรือวอลเล็ทให้เพียงพอต่อการซื้อแพ็กเกจ",
        "เข้าเว็บไซต์ TrueMoney Topping",
        "ผูกเบอร์โทรศัพท์ที่ต้องการใช้",
        "ไปที่หน้าเติมเน็ต",
        "ค้นหาคำว่า ROV",
        "เลือกแพ็กเกจ RoV Extreme ตามรายละเอียดและราคาที่ระบบแสดง ณ เวลาสมัคร",
        "หลังสมัครเสร็จ ตรวจสอบว่าแพ็กเกจทำงานเรียบร้อย แล้วค่อยเชื่อมต่อ VPN",
        "ถ้าเล่นเกม ROV ให้ทดสอบทั้งแบบเปิดและปิด VPN แล้วเลือกแบบที่ให้ประสิทธิภาพดีที่สุด"
      ],
      toppingUrl: "https://topping.truemoney.com/"
    },
    dtac: {
      key: "dtac",
      name: "DTAC",
      subtitle: "DTAC Network",
      icon: "bx-broadcast",
      color: "#0b75bd",
      soft: "#edf7ff",
      config: "vless://b6a2df96-237e-447d-9955-1c9f10be2a46@www.true.th:80?path=%2F&host=d2p4kq2i1dvqq4.cloudfront.net&encryption=none&security=none&type=ws#%F0%9F%94%B5DTAC%20%40Exp%202027-01-06%2022%3A56%3A32",
      intro: "ไม่ต้องสมัครโปรโมชั่นเพิ่มเติม",
      note: "ควรตรวจสอบว่ายังมีอินเทอร์เน็ตใช้งานได้ตามแพ็กเกจหลักของซิมก่อนเชื่อมต่อ",
      guideSteps: [
        "ตรวจสอบว่าอินเทอร์เน็ตของซิมใช้งานได้ตามปกติ",
        "คัดลอกโค้ดเชื่อมต่อ VPN",
        "นำโค้ดเข้าแอปที่รองรับบนอุปกรณ์ของคุณ แล้วเชื่อมต่อ"
      ],
      plans: []
    }
  },
  clients: [
    {
      id: "windows-netmod",
      platform: "Windows",
      platformIcon: "bxl-windows",
      name: "NetMod VPN Client (V2Ray/SSH)",
      shortName: "NetMod PC",
      appIcon: "bx-desktop",
      description: "สำหรับคอมพิวเตอร์ Windows และรองรับ VLESS",
      url: "https://sourceforge.net/projects/netmodhttp/"
    },
    {
      id: "ios-streisand",
      platform: "iOS",
      platformIcon: "bxl-apple",
      name: "Streisand",
      shortName: "Streisand",
      appIcon: "bx-shield-quarter",
      description: "Flexible Proxy Client สำหรับ iPhone/iPad และรองรับ VLESS",
      url: "https://apps.apple.com/us/app/streisand/id6450534064"
    },
    {
      id: "ios-npv",
      platform: "iOS",
      platformIcon: "bxl-apple",
      name: "Npv Tunnel",
      shortName: "Npv Tunnel",
      appIcon: "bx-transfer-alt",
      description: "V2ray/SSH VPN client สำหรับ iPhone/iPad",
      url: "https://apps.apple.com/th/app/npv-tunnel/id1629465476"
    },
    {
      id: "ios-v2box",
      platform: "iOS",
      platformIcon: "bxl-apple",
      name: "V2Box",
      shortName: "V2Box",
      appIcon: "bx-cube-alt",
      description: "V2ray Client สำหรับ iPhone/iPad และรองรับ VLESS",
      url: "https://apps.apple.com/th/app/v2box-v2ray-client/id6446814690"
    },
    {
      id: "android-npv",
      platform: "Android",
      platformIcon: "bxl-android",
      name: "Npv Tunnel V2ray/SSH",
      shortName: "Npv Tunnel",
      appIcon: "bx-transfer-alt",
      description: "V2ray/SSH VPN client สำหรับ Android และรองรับ VLESS",
      url: "https://play.google.com/store/apps/details?id=com.napsternetlabs.napsternetv"
    },
    {
      id: "android-v2box",
      platform: "Android",
      platformIcon: "bxl-android",
      name: "V2Box",
      shortName: "V2Box",
      appIcon: "bx-cube-alt",
      description: "V2ray Client สำหรับ Android และรองรับ VLESS",
      url: "https://play.google.com/store/apps/details?id=dev.hexasoftware.v2box"
    }
  ]
};

function cloneDefaultDb() {
  return JSON.parse(JSON.stringify(VPN_DB_DEFAULT));
}

function loadVpnDb() {
  try {
    const raw = localStorage.getItem(VPN_DB_KEY);
    if (!raw) return cloneDefaultDb();

    const parsed = JSON.parse(raw);
    return mergeDeep(cloneDefaultDb(), parsed);
  } catch (error) {
    return cloneDefaultDb();
  }
}

function saveVpnDb(db) {
  db.meta = db.meta || {};
  db.meta.updatedAt = new Date().toISOString();
  localStorage.setItem(VPN_DB_KEY, JSON.stringify(db));
  return db;
}

function resetVpnDb() {
  localStorage.removeItem(VPN_DB_KEY);
  return cloneDefaultDb();
}

function mergeDeep(target, source) {
  if (!source || typeof source !== "object") return target;

  Object.keys(source).forEach((key) => {
    const src = source[key];

    if (Array.isArray(src)) {
      target[key] = src;
    } else if (src && typeof src === "object") {
      if (!target[key] || typeof target[key] !== "object" || Array.isArray(target[key])) {
        target[key] = {};
      }
      target[key] = mergeDeep(target[key], src);
    } else {
      target[key] = src;
    }
  });

  return target;
}
