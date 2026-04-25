/**
 * Guest History Service - Quản lý lịch sử nghe nhạc cho người dùng khách
 * Tự động xóa dữ liệu sau 3 ngày
 */

const GUEST_HISTORY_KEY = 'smusic_guest_history';
const EXPIRATION_TIME = 3 * 24 * 60 * 60 * 1000; // 3 days in milliseconds
const MAX_ITEMS = 15;

/**
 * Thêm bài hát vào lịch sử nghe của khách
 * @param {Object} track - Đối tượng bài hát
 */
export function addToGuestHistory(track) {
  if (!track) return;

  try {
    // Đọc lịch sử hiện tại
    const history = getGuestHistoryRaw();

    // Loại bỏ bài hát nếu đã tồn tại để tránh trùng lặp
    const filteredHistory = history.filter(
      (item) => item.TrackId !== track.TrackId && item.id !== track.id
    );

    // Tạo object mới với timestamp
    const newEntry = {
      ...track,
      playedAt: Date.now(),
    };

    // Thêm vào đầu mảng và giữ lại tối đa 15 bài
    const updatedHistory = [newEntry, ...filteredHistory].slice(0, MAX_ITEMS);

    // Lưu vào localStorage
    localStorage.setItem(GUEST_HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (err) {
    console.warn('Error adding to guest history:', err);
  }
}

/**
 * Đọc raw history từ localStorage mà không dọn rác
 * @returns {Array} Mảng bài hát
 */
export function getGuestHistoryRaw() {
  try {
    const history = localStorage.getItem(GUEST_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (err) {
    console.warn('Error reading guest history:', err);
    return [];
  }
}

/**
 * Lấy lịch sử với tự động dọn rác (xóa bài cũ hơn 3 ngày)
 * @returns {Array} Mảng bài hát còn hạn
 */
export function getGuestHistory() {
  try {
    const history = getGuestHistoryRaw();
    const now = Date.now();

    // Lọc bỏ những bài hát quá 3 ngày
    const validHistory = history.filter((item) => {
      const playedAt = item.playedAt || 0;
      const age = now - playedAt;
      return age < EXPIRATION_TIME;
    });

    // Lưu lại lịch sử đã lọc
    if (validHistory.length !== history.length) {
      if (validHistory.length === 0) {
        localStorage.removeItem(GUEST_HISTORY_KEY);
      } else {
        localStorage.setItem(GUEST_HISTORY_KEY, JSON.stringify(validHistory));
      }
    }

    return validHistory;
  } catch (err) {
    console.warn('Error getting guest history:', err);
    return [];
  }
}

/**
 * Xóa toàn bộ lịch sử khách
 */
export function clearGuestHistory() {
  try {
    localStorage.removeItem(GUEST_HISTORY_KEY);
  } catch (err) {
    console.warn('Error clearing guest history:', err);
  }
}

/**
 * Tính thời gian còn lại của một bài hát (bao nhiêu giờ/ngày trước khi hết hạn)
 * @param {number} playedAt - Timestamp khi bài được phát
 * @returns {Object} { days, hours, minutes }
 */
export function getExpirationTime(playedAt) {
  try {
    const now = Date.now();
    const age = now - playedAt;
    const timeLeft = EXPIRATION_TIME - age;

    if (timeLeft <= 0) {
      return { expired: true, days: 0, hours: 0, minutes: 0 };
    }

    const days = Math.floor(timeLeft / (24 * 60 * 60 * 1000));
    const hours = Math.floor((timeLeft % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000));

    return { expired: false, days, hours, minutes };
  } catch (err) {
    console.warn('Error calculating expiration time:', err);
    return { expired: false, days: 3, hours: 0, minutes: 0 };
  }
}

/**
 * Định dạng thời gian còn lại thành chuỗi dễ đọc
 * @param {number} playedAt - Timestamp khi bài được phát
 * @returns {string} Ví dụ: "2 ngày 5 giờ" hoặc "Hết hạn"
 */
export function formatExpirationTime(playedAt) {
  const { expired, days, hours } = getExpirationTime(playedAt);

  if (expired) {
    return 'Hết hạn';
  }

  if (days > 0) {
    return `${days} ngày ${hours} giờ`;
  }

  return `${hours} giờ`;
}
