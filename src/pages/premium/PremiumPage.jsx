import React, { useState } from 'react';
import { FiCheck, FiStar, FiMusic, FiShield } from 'react-icons/fi';

export default function Premium() {
  // Biến state mô phỏng trạng thái tài khoản. 
  // Trong thực tế, biến này sẽ được lấy từ API hoặc Redux/Zustand store.
  const [isPremium, setIsPremium] = useState(false);

  return (
    <div className="min-h-full py-12 px-6 flex flex-col items-center relative">
      
      {/* CÔNG TẮC TEST (Dành cho Developer) */}
      <div className="absolute top-4 right-6 flex items-center gap-3 bg-gray-800/10 px-4 py-2 rounded-full border border-gray-700/20">
        <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Test Mode:</span>
        <button 
          onClick={() => setIsPremium(!isPremium)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isPremium ? 'bg-yellow-500' : 'bg-gray-600'}`}
        >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isPremium ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>

      {/* RENDER THEO ĐIỀU KIỆN */}
      {isPremium ? (
        
        /* GIAO DIỆN KHI ĐÃ LÀ VIP */
        <div className="w-full max-w-2xl mt-12 flex flex-col items-center text-center animate-fade-in">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-yellow-500 blur-[50px] opacity-20 rounded-full"></div>
              <div className="w-32 h-32 bg-gradient-to-tr from-yellow-600 to-yellow-300 rounded-full flex items-center justify-center relative z-10 shadow-[0_0_40px_rgba(234,179,8,0.4)]">
              <FiStar className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 mb-4 tracking-tight">
            Chúc mừng, Đặc Quyền Là Của Bạn!
          </h1>
          <p className="text-gray-400 text-lg mb-10 max-w-lg">
            Tài khoản của bạn đang sử dụng gói <span className="text-yellow-400 font-bold">S-MUSIC PREMIUM</span>. Hãy tận hưởng không gian âm nhạc đỉnh cao không giới hạn.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {[
              { icon: FiMusic, title: "Chất lượng Lossless", desc: "Âm thanh nguyên bản" },
              { icon: FiStar, title: "Không Quảng Cáo", desc: "Trải nghiệm xuyên suốt" },
              { icon: FiShield, title: "Huy hiệu VIP", desc: "Nổi bật trên Forum" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gray-800/10 border border-yellow-500/20 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-gray-800/20 transition-colors">
                <feature.icon className="w-8 h-8 text-yellow-400 mb-3" />
                <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

      ) : (

        /* GIAO DIỆN MỜI CHÀO NÂNG CẤP */
        <div className="w-full max-w-5xl flex flex-col items-center animate-fade-in">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Mở Khóa Toàn Bộ Tiềm Năng</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Nâng cấp lên Premium để nghe nhạc chất lượng cao nhất, tải nhạc offline và gỡ bỏ hoàn toàn quảng cáo phiền phức.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            
            {/* Gói Free */}
            <div className="bg-[#121212] border border-gray-700/20 rounded-3xl p-8 flex flex-col h-full">
              <h2 className="text-2xl font-bold text-white mb-2">Gói Cơ Bản</h2>
              <div className="text-4xl font-extrabold text-white mb-6">Miễn Phí</div>
              <p className="text-gray-400 mb-8 pb-8 border-b border-gray-700/20">Trải nghiệm âm nhạc với các tính năng cơ bản.</p>
              
              <ul className="space-y-4 mb-auto">
                {['Nghe kho nhạc tiêu chuẩn', 'Truy cập Forum cộng đồng', 'Có chứa quảng cáo audio', 'Chất lượng âm thanh 128kbps'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <FiCheck className={idx < 2 ? "text-white" : "text-gray-600"} />
                    <span className={idx >= 2 ? "text-gray-500 line-through" : ""}>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full mt-10 py-4 rounded-xl font-bold bg-white/10 text-white hover:bg-white/20 transition-colors">
                Đang Sử Dụng
              </button>
            </div>

            {/* Gói Premium */}
            <div className="relative bg-gradient-to-b from-[#2a1f00] to-[#121212] border border-yellow-500/50 rounded-3xl p-8 flex flex-col h-full transform md:-translate-y-4 shadow-[0_0_50px_rgba(234,179,8,0.1)]">
              <div className="absolute -top-4 right-8 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full">
                Khuyên Dùng
              </div>
              
              <h2 className="text-2xl font-bold text-yellow-500 mb-2 flex items-center gap-2">
                <FiStar /> Premium
              </h2>
              <div className="text-4xl font-extrabold text-white mb-1">
                499.999<span className="text-lg text-gray-400 font-medium">đ / tháng</span>
              </div>
              <p className="text-gray-400 mb-8 mt-4 pb-8 border-b border-yellow-500/20">Dành cho những đôi tai khắt khe nhất.</p>
              
              <ul className="space-y-4 mb-auto">
                {['Chất lượng âm thanh Lossless/320kbps', 'Không quảng cáo gián đoạn', 'Huy hiệu VIP trên Forum', 'Tải nhạc nghe Offline', 'Nghe chung cùng bạn bè (Session)'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-white">
                    <FiCheck className="text-yellow-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full mt-10 py-4 rounded-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:scale-[1.02] transition-transform shadow-[0_10px_20px_rgba(234,179,8,0.2)]">
                Nâng Cấp Ngay
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}