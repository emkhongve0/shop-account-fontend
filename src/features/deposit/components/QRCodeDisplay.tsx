interface QRCodeDisplayProps {
  value: string; // Đây chính là đường dẫn qrCodeUrl thật nhận được từ API Backend
  size?: number;
}

export default function QRCodeDisplay({
  value,
  size = 200,
}: QRCodeDisplayProps) {
  return (
    <div
      className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 inline-block"
      style={{ lineHeight: 0 }}
    >
      {/* Thay thế thuật toán mô phỏng ma trận bằng thẻ ảnh nhận link QR động từ Backend */}
      <img
        src={value}
        alt="VietQR Chuyển Khoản Động"
        width={size}
        height={size}
        className="object-contain transition-opacity duration-300"
        loading="lazy"
        onError={(e) => {
          // Xử lý fallback trong trường hợp link API VietQR gặp sự cố tạm thời
          (e.target as HTMLImageElement).src =
            "https://placehold.co/200x200/f1f5f9/94a3b8?text=QR+Error";
        }}
      />
    </div>
  );
}
