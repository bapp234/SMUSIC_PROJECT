import React, { useState } from 'react';
import {
  FiSettings,
  FiUpload,
  FiShield,
  FiZap,
  FiUsers,
  FiSave,
  FiAlertCircle,
  FiHardDrive,
  FiInfo
} from 'react-icons/fi';

// Component Nút gạt (Toggle)
function Toggle({ checked, onChange, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 flex items-center p-1 rounded-full transition-all ${checked ? 'bg-gradient-to-r from-[#f33a84] to-violet-500' : 'bg-white/6'} ${className}`}
    >
      <div className={`w-4 h-4 bg-white rounded-full shadow transform transition ${checked ? 'translate-x-6' : ''}`} />
    </button>
  );
}

// Component Select cơ bản
function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-[#09090b] border border-white/10 rounded-xl px-3 py-2 text-zinc-50 w-full outline-none focus:border-pink-500">
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

// Component Bảo mật Key (Ẩn và Thay thế)
function SecureCredential({ label, value, onReplace, showInAdvancedOnly = true, advancedVisible = false }) {
  const [open, setOpen] = useState(false);
  const [candidate, setCandidate] = useState('');

  if (showInAdvancedOnly && !advancedVisible) return null;

  const masked = value ? `••••••••${String(value).slice(-4)}` : 'Chưa thiết lập';

  function save() {
    if (!candidate) return;
    if (confirm('Thay thế khóa bảo mật? Hành động này sẽ cập nhật cấu hình hệ thống ngay lập tức.')) {
      onReplace(candidate);
      setCandidate('');
      setOpen(false);
    }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="text-xs text-zinc-400 font-bold uppercase tracking-wider">{label}</div>
        <div className="mt-1 font-mono text-zinc-50">{masked}</div>
      </div>

      <div className="flex items-center gap-2">
        {!open ? (
          <button onClick={() => setOpen(true)} className="px-4 py-2 bg-white/5 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors">Thay thế</button>
        ) : (
          <div className="flex items-center gap-2">
            <input value={candidate} onChange={(e) => setCandidate(e.target.value)} placeholder="Dán khóa mới vào đây..." className="bg-[#09090b] border border-pink-500/50 rounded-xl px-3 py-2 text-sm w-48 sm:w-64 outline-none focus:border-pink-500 font-mono" />
            <button onClick={save} className="px-4 py-2 bg-pink-500 text-white font-medium rounded-lg hover:bg-pink-600 transition-colors">Lưu</button>
            <button onClick={() => { setOpen(false); setCandidate(''); }} className="px-4 py-2 border border-white/10 text-zinc-400 hover:text-white rounded-lg transition-colors">Hủy</button>
          </div>
        )}
      </div> 
    </div>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [advancedVisible, setAdvancedVisible] = useState(false);
  const [env, setEnv] = useState('staging'); 
  
  // State tổng chứa toàn bộ cài đặt
  const [settings, setSettings] = useState({
    general: {
      siteName: 'SMusic',
      maintenance: false,
      sessionDuration: '24h'
    },
    content: {
      uploadsEnabled: true,
      requireApproval: false,
      allowComments: true,
      maxFileSizeMb: '50',
      allowedFormats: '.mp3, .wav, .m4a'
    },
    security: {
      rateLimiting: true,
      requestsPerMinute: '120',
      limitLoginAttempts: '5',
      antiSpam: true
    },
    performance: {
      cachingEnabled: true,
      cacheDuration: '60m',
      audioOptimization: true
    },
    community: {
      allowFollows: true,
      allowPublicPlaylists: true,
      reportingEnabled: true,
      autoHideAfterReports: '5'
    },
    advanced: {
      sessionHours: 24,
      cacheTtlMinutes: 60,
      allowedDomains: 'https://smusic.vn, http://localhost:5173'
    },
    credentials: {
      smtpPassword: '',
      storageApiKey: '',
      storageApiSecret: '',
      stripeSecret: '',
      vnpMerchantKey: ''
    }
  });

  // Hàm cập nhật state dùng chung
  function update(path, value) {
    const parts = path.split('.');
    setSettings((prev) => {
      const next = { ...prev };
      let cur = next;
      for (let i = 0; i < parts.length - 1; i++) {
        cur[parts[i]] = { ...cur[parts[i]] };
        cur = cur[parts[i]];
      }
      cur[parts[parts.length - 1]] = value;
      return next;
    });
  }

  function replaceSecret(path, val) {
    update(`credentials.${path}`, val);
  }

  function save() {
    if (env === 'production') {
      if (!confirm('Bạn đang lưu vào môi trường PRODUCTION. Xác nhận bạn hiểu rõ đây là thay đổi trên thực tế.')) return;
    }
    console.log('Dữ liệu lưu:', settings);
    alert('Đã lưu cấu hình thành công!');
  }

  const TABS = [
    { id: 'general', label: 'Cài đặt chung', icon: <FiSettings />, desc: 'Thông tin cơ bản' },
    { id: 'content', label: 'Tải lên & Nội dung', icon: <FiUpload />, desc: 'Quản lý file nhạc' },
    { id: 'security', label: 'Bảo mật & Anti-Spam', icon: <FiShield />, desc: 'Bảo vệ hệ thống' },
    { id: 'performance', label: 'Hiệu năng & Cache', icon: <FiZap />, desc: 'Tốc độ website' },
    { id: 'community', label: 'Cộng đồng', icon: <FiUsers />, desc: 'Tính năng xã hội' },
    { id: 'advanced', label: 'Nâng cao (Advanced)', icon: <FiHardDrive />, desc: 'Chỉ dành cho IT' }
  ];

  return (
    <div className="space-y-6 pb-10 animate-fade-in">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">Cài đặt Hệ thống</h1>
          <p className="text-sm text-zinc-400 mt-1">Bảng điều khiển xem các tùy chọn kỹ thuật.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center p-1 bg-white/5 rounded-xl text-sm">
            <button onClick={() => setEnv('staging')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${env === 'staging' ? 'bg-zinc-800 text-zinc-50 shadow-md' : 'text-zinc-400 hover:text-white'}`}>Sandbox</button>
            <button onClick={() => setEnv('production')} className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${env === 'production' ? 'bg-gradient-to-r from-[#f33a84] to-violet-500 text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}>
              Production
            </button>
          </div>
          <button 
  onClick={() => setAdvancedVisible(v => !v)} 
  className={`px-4 py-2 text-sm font-bold rounded-xl border transition-all duration-300 flex items-center gap-2 ${
    advancedVisible 
      ? 'bg-pink-500/10 border-pink-500/50 text-pink-400 shadow-[0_0_15px_rgba(243,58,132,0.1)]' 
      : 'border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'
  }`}
>
  <span className={`w-2 h-2 rounded-full ${advancedVisible ? 'bg-pink-500 animate-pulse' : 'bg-zinc-600'}`}></span>
  {advancedVisible ? 'Tắt Nâng cao' : 'Bật Nâng cao'}
</button>
        </div>
      </div>

      {env === 'production' && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <FiAlertCircle className="text-red-400 text-xl shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-red-400 uppercase tracking-wider text-sm">Chế độ Vận hành (Production)</div>
            <div className="text-sm text-red-300/80 mt-1">Cẩn thận: Các thay đổi sẽ lập tức ảnh hưởng đến người dùng thực tế. Các khóa bảo mật đã được ẩn.</div>
          </div>
        </div>
      )}

      {/* ĐÃ FIX LỖI KÉO DÀN BOX Ở ĐÂY: Thêm items-start */}
      <div className="flex flex-col lg:flex-row items-start gap-8">
        
        {/* SIDEBAR TABS */}
        <aside className="w-full lg:w-64 bg-[#18181b] rounded-2xl p-3 border border-white/5 shrink-0 sticky top-24">
          <nav className="space-y-1">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${activeTab === t.id ? 'bg-white/10 text-zinc-50' : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'}`}>
                <span className={`text-lg ${activeTab === t.id ? 'text-[#f33a84]' : 'text-zinc-500'}`}>{t.icon}</span>
                <div className="text-left">
                  <div className="font-medium">{t.label}</div>
                  <div className="text-xs text-zinc-500 hidden lg:block">{t.desc}</div>
                </div>
              </button>
            ))}
          </nav>
        </aside>

        {/* CONTENT AREA */}
        <div className="flex-1 w-full space-y-6">
          
          {/* GENERAL */}
          {activeTab === 'general' && (
            <div className="bg-[#18181b] p-6 md:p-8 rounded-2xl border border-white/5 animate-slide-up">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2"><FiSettings className="text-[#f33a84]" /> Cài đặt chung</h2>
              </div>

              <div className="space-y-6 max-w-2xl">
                <div>
                  <label className="block text-sm font-bold text-zinc-400 mb-2">Tên Website (Site name)</label>
                  <input value={settings.general.siteName} onChange={(e) => update('general.siteName', e.target.value)} className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-2.5 text-zinc-100 outline-none focus:border-pink-500" />
                  <div className="text-xs text-zinc-500 mt-2">Tên công khai hiển thị trên trình duyệt và email gửi đi.</div>
                </div>

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Bảo trì hệ thống</div>
                    <div className="text-sm text-zinc-500 mt-1">Khi bật, khách truy cập sẽ bị chặn. Chỉ Admin mới có thể đăng nhập.</div>
                  </div>
                  <Toggle checked={settings.general.maintenance} onChange={(v) => update('general.maintenance', v)} />
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-400 mb-2">Thời gian duy trì đăng nhập</label>
                  <Select value={settings.general.sessionDuration} onChange={(v) => update('general.sessionDuration', v)} options={[{value:'1h',label:'1 giờ'},{value:'6h',label:'6 giờ'},{value:'24h',label:'24 giờ'},{value:'7d',label:'7 ngày'}]} />
                  <div className="text-xs text-zinc-500 mt-2">Thời gian người dùng được giữ đăng nhập trước khi phải xác thực lại.</div>
                </div>
              </div>
            </div>
          )}

          {/* CONTENT & UPLOAD */}
          {activeTab === 'content' && (
            <div className="bg-[#18181b] p-6 md:p-8 rounded-2xl border border-white/5 animate-slide-up">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2"><FiUpload className="text-[#f33a84]" /> Tải lên & Nội dung</h2>
              </div>

              <div className="space-y-5 max-w-2xl">
                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Cho phép người dùng Tải nhạc lên</div>
                    <div className="text-sm text-zinc-500 mt-1">Mở chức năng Upload cho User bình thường.</div>
                  </div>
                  <Toggle checked={settings.content.uploadsEnabled} onChange={(v) => update('content.uploadsEnabled', v)} />
                </div>

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Yêu cầu duyệt nhạc (Kiểm duyệt)</div>
                    <div className="text-sm text-zinc-500 mt-1">Bài hát mới phải được Admin duyệt trước khi hiển thị công khai.</div>
                  </div>
                  <Toggle checked={settings.content.requireApproval} onChange={(v) => update('content.requireApproval', v)} />
                </div>

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Cho phép Bình luận</div>
                    <div className="text-sm text-zinc-500 mt-1">Cho phép User bình luận vào bài hát và danh sách phát.</div>
                  </div>
                  <Toggle checked={settings.content.allowComments} onChange={(v) => update('content.allowComments', v)} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-400 mb-2">Dung lượng tối đa (Max File Size)</label>
                    <Select value={settings.content.maxFileSizeMb} onChange={(v) => update('content.maxFileSizeMb', v)} options={[{value:'15',label:'15 MB'},{value:'50',label:'50 MB'},{value:'100',label:'100 MB'}]} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-400 mb-2">Định dạng cho phép</label>
                    <input value={settings.content.allowedFormats} onChange={(e) => update('content.allowedFormats', e.target.value)} className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-2.5 text-zinc-100 outline-none focus:border-pink-500 font-mono text-sm" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === 'security' && (
            <div className="bg-[#18181b] p-6 md:p-8 rounded-2xl border border-white/5 animate-slide-up">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2"><FiShield className="text-[#f33a84]" /> Bảo mật hệ thống</h2>
              </div>

              <div className="space-y-5 max-w-2xl">
                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Giới hạn yêu cầu (Rate Limiting)</div>
                    <div className="text-sm text-zinc-500 mt-1">Giới hạn số lần gọi API để chống Spam và DDoS.</div>
                  </div>
                  <Toggle checked={settings.security.rateLimiting} onChange={(v) => update('security.rateLimiting', v)} />
                </div>

                {settings.security.rateLimiting && (
                  <div className="pl-4 border-l-2 border-[#f33a84]/50 ml-2">
                    <label className="block text-sm font-bold text-zinc-400 mb-2">Số Request / Phút / IP</label>
                    <Select value={settings.security.requestsPerMinute} onChange={(v) => update('security.requestsPerMinute', v)} options={[{value:'30',label:'30 requests/phút'},{value:'60',label:'60 requests/phút'},{value:'120',label:'120 requests/phút'},{value:'300',label:'300 requests/phút'}]} />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-zinc-400 mb-2">Giới hạn thử đăng nhập (Brute-force limit)</label>
                  <Select value={settings.security.limitLoginAttempts} onChange={(v) => update('security.limitLoginAttempts', v)} options={[{value:'3',label:'Khóa sau 3 lần sai'},{value:'5',label:'Khóa sau 5 lần sai'},{value:'10',label:'Khóa sau 10 lần sai'}]} />
                </div>

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Bộ lọc Anti-Spam (BETA)</div>
                    <div className="text-sm text-zinc-500 mt-1">Sử dụng thuật toán lọc tự động cho nội dung thô tục và spam link.</div>
                  </div>
                  <Toggle checked={settings.security.antiSpam} onChange={(v) => update('security.antiSpam', v)} />
                </div>
              </div>
            </div>
          )}

          {/* PERFORMANCE */}
          {activeTab === 'performance' && (
            <div className="bg-[#18181b] p-6 md:p-8 rounded-2xl border border-white/5 animate-slide-up">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2"><FiZap className="text-[#f33a84]" /> Hiệu năng & Tối ưu</h2>
              </div>

              <div className="space-y-5 max-w-2xl">
                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Bật bộ nhớ đệm (Caching)</div>
                    <div className="text-sm text-zinc-500 mt-1">Lưu trữ dữ liệu truy vấn tĩnh để tăng tốc độ tải trang (Redis).</div>
                  </div>
                  <Toggle checked={settings.performance.cachingEnabled} onChange={(v) => update('performance.cachingEnabled', v)} />
                </div>

                {settings.performance.cachingEnabled && (
                  <div className="pl-4 border-l-2 border-[#f33a84]/50 ml-2">
                    <label className="block text-sm font-bold text-zinc-400 mb-2">Thời gian lưu Cache (Duration)</label>
                    <Select value={settings.performance.cacheDuration} onChange={(v) => update('performance.cacheDuration', v)} options={[{value:'5m',label:'5 phút'},{value:'30m',label:'30 phút'},{value:'60m',label:'1 giờ'},{value:'360m',label:'6 giờ'},{value:'1440m',label:'24 giờ'}]} />
                  </div>
                )}

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Tối ưu Audio (Server-side)</div>
                    <div className="text-sm text-zinc-500 mt-1">Áp dụng chuẩn hóa âm lượng và nén băng thông khi stream.</div>
                  </div>
                  <Toggle checked={settings.performance.audioOptimization} onChange={(v) => update('performance.audioOptimization', v)} />
                </div>
              </div>
            </div>
          )}

          {/* COMMUNITY */}
          {activeTab === 'community' && (
            <div className="bg-[#18181b] p-6 md:p-8 rounded-2xl border border-white/5 animate-slide-up">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2"><FiUsers className="text-[#f33a84]" /> Quản lý Cộng đồng</h2>
              </div>

              <div className="space-y-5 max-w-2xl">
                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Cho phép Follow (Theo dõi)</div>
                    <div className="text-sm text-zinc-500 mt-1">Người dùng có thể theo dõi nhau và xem hoạt động.</div>
                  </div>
                  <Toggle checked={settings.community.allowFollows} onChange={(v) => update('community.allowFollows', v)} />
                </div>

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Danh sách phát công khai</div>
                    <div className="text-sm text-zinc-500 mt-1">Cho phép chia sẻ Playlist với cộng đồng.</div>
                  </div>
                  <Toggle checked={settings.community.allowPublicPlaylists} onChange={(v) => update('community.allowPublicPlaylists', v)} />
                </div>

                <div className="flex items-center justify-between p-5 bg-[#09090b] rounded-xl border border-white/5">
                  <div>
                    <div className="font-bold text-zinc-100">Hệ thống Report (Báo cáo)</div>
                    <div className="text-sm text-zinc-500 mt-1">Cho phép gửi khiếu nại về nội dung độc hại.</div>
                  </div>
                  <Toggle checked={settings.community.reportingEnabled} onChange={(v) => update('community.reportingEnabled', v)} />
                </div>

                {settings.community.reportingEnabled && (
                  <div className="pl-4 border-l-2 border-[#f33a84]/50 ml-2">
                    <label className="block text-sm font-bold text-zinc-400 mb-2">Tự động ẩn sau số lượng Report</label>
                    <Select value={settings.community.autoHideAfterReports} onChange={(v) => update('community.autoHideAfterReports', v)} options={[{value:'3',label:'3 reports'},{value:'5',label:'5 reports'},{value:'10',label:'10 reports'},{value:'15',label:'15 reports'}]} />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ADVANCED */}
          {activeTab === 'advanced' && (
            <div className="bg-[#18181b] p-6 md:p-8 rounded-2xl border border-white/5 animate-slide-up">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2"><FiHardDrive className="text-[#f33a84]" /> Cấu hình Kỹ thuật (Advanced)</h2>
              </div>

              {!advancedVisible ? (
                <div className="p-5 bg-[#09090b] rounded-xl border border-white/10 flex items-start gap-4">
                  <FiInfo className="text-[#f33a84] text-xl mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-zinc-100">Cài đặt nâng cao đang bị ẩn</div>
                    <div className="text-sm text-zinc-400 mt-1">Khu vực này chứa các cấu hình API Key và biến môi trường.</div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <label className="block text-sm font-bold text-zinc-400 mb-2">Allowed Domains (CORS Origins)</label>
                    <textarea value={settings.advanced.allowedDomains} onChange={(e) => update('advanced.allowedDomains', e.target.value)} className="w-full bg-[#09090b] border border-white/10 rounded-xl px-4 py-3 text-zinc-100 font-mono text-sm outline-none focus:border-pink-500" rows={3} />
                    <div className="text-xs text-zinc-500 mt-2">Danh sách các domain được phép gọi API (cách nhau bằng dấu phẩy).</div>
                  </div>

                  <div className="p-6 bg-[#09090b] rounded-xl border border-red-500/20 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-red-500/10 text-red-400 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Mật khẩu & API Keys</div>
                    <h3 className="font-bold text-zinc-100 mb-4">Chứng chỉ & Khóa bảo mật</h3>
                    
                    <div className="space-y-4">
                      <SecureCredential label="Mật khẩu SMTP Server" value={settings.credentials.smtpPassword} onReplace={(v) => replaceSecret('smtpPassword', v)} showInAdvancedOnly={true} advancedVisible={advancedVisible} />
                      <div className="border-t border-white/5" />
                      <SecureCredential label="Cloudinary API Key" value={settings.credentials.storageApiKey} onReplace={(v) => replaceSecret('storageApiKey', v)} showInAdvancedOnly={true} advancedVisible={advancedVisible} />
                      <div className="border-t border-white/5" />
                      <SecureCredential label="Cloudinary API Secret" value={settings.credentials.storageApiSecret} onReplace={(v) => replaceSecret('storageApiSecret', v)} showInAdvancedOnly={true} advancedVisible={advancedVisible} />
                      <div className="border-t border-white/5" />
                      <SecureCredential label="Stripe Secret Key" value={settings.credentials.stripeSecret} onReplace={(v) => replaceSecret('stripeSecret', v)} showInAdvancedOnly={true} advancedVisible={advancedVisible} />
                      <div className="border-t border-white/5" />
                      <SecureCredential label="VNPay HashSecret" value={settings.credentials.vnpMerchantKey} onReplace={(v) => replaceSecret('vnpMerchantKey', v)} showInAdvancedOnly={true} advancedVisible={advancedVisible} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* NÚT LƯU Ở ĐÁY TẤT CẢ CÁC TAB */}
          <div className="flex justify-end gap-4 border-t border-white/5 pt-6 mt-6">
            <button className="px-5 py-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium">Khôi phục mặc định</button>
            <button onClick={save} className="px-6 py-2.5 rounded-xl bg-[#f33a84] hover:bg-[#db2770] text-white font-bold hover:shadow-[0_0_15px_rgba(243,58,132,0.3)] flex items-center gap-2 transition-all"><FiSave /> Lưu hệ thống</button>
          </div>
        </div>
      </div>
    </div>
  );
}