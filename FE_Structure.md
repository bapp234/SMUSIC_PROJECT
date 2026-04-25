# FE Structure

Tài liệu này mô tả cấu trúc frontend hiện tại của dự án ReactJS sau quá trình tái cấu trúc theo hướng **Feature-Sliced Design (FSD)** và **Domain-Driven Design (DDD)**.

Mục tiêu của cách tổ chức này là:

- giúp đội phát triển dễ mở rộng hệ thống
- giúp quản lý dự án dễ hình dung từng phần của sản phẩm nằm ở đâu
- giúp việc sửa đổi diễn ra an toàn hơn, hạn chế hiệu ứng dây chuyền

---

## 1. Sơ Đồ Cây Thư Mục `src`

```text
src/
├── api/
│   ├── albumApi.js
│   ├── authApi.js
│   ├── axiosClient.js
│   ├── communityApi.js
│   ├── genreApi.js
│   └── trackApi.js
├── assets/
│   ├── hero.png
│   ├── logo_main.png
│   ├── react.svg
│   ├── vite.svg
│   ├── icon/
│   │   ├── community.svg
│   │   ├── dashboard.svg
│   │   ├── Download.svg
│   │   ├── Forward.svg
│   │   ├── Home.svg
│   │   ├── Library.svg
│   │   ├── like.svg
│   │   ├── likefill.svg
│   │   ├── more.svg
│   │   ├── mylibrary.svg
│   │   ├── myplaylist.svg
│   │   ├── Pause.svg
│   │   ├── Play.svg
│   │   ├── Quality.svg
│   │   ├── repeat.svg
│   │   ├── Rewind.svg
│   │   ├── Settings.svg
│   │   ├── Shuffle.svg
│   │   ├── Stop.svg
│   │   ├── topsong.svg
│   │   ├── Upload.svg
│   │   ├── User.svg
│   │   └── Volume.svg
│   └── poster/
│       ├── poster1.jpg
│       ├── poster2.png
│       ├── poster3.png
│       ├── poster4.png
│       ├── poster5.png
│       └── poster6.png
├── components/
│   ├── UserProtectedRoute.jsx
│   ├── admin/
│   │   ├── AdminHeader.jsx
│   │   ├── AdminLayout.jsx
│   │   ├── AdminSidebar.jsx
│   │   ├── AdminUploadModal.jsx
│   │   ├── Header.jsx
│   │   ├── LineChart.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── UserMenu.jsx
│   ├── auth/
│   │   ├── AuthLayout.jsx
│   │   └── AuthPageLayout.jsx
│   └── body/
│       ├── BannerCarousel.jsx
│       └── Body.jsx
├── config/
│   └── index.js
├── context/
│   ├── AudioContext.jsx
│   └── AuthContext.jsx
├── entities/
│   ├── post/
│   │   └── ui/
│   │       └── PostItem.jsx
│   └── track/
│       └── ui/
│           └── SongCard.jsx
├── features/
│   ├── charts/
│   │   ├── filter/
│   │   │   └── ui/
│   │   │       └── ChartFilter.jsx
│   │   └── ranking/
│   │       └── ui/
│   │           ├── ChartTrackItem.jsx
│   │           └── PodiumItem.jsx
│   └── upload/
│       ├── bulk-upload/
│       │   └── ui/
│       │       └── BulkUploadRow.jsx
│       ├── dashboard/
│       │   └── ui/
│       │       └── UploadDashboard.jsx
│       └── open-erp-select/
│           └── ui/
│               └── OpenErpSelect.jsx
├── hooks/
│   ├── useApiWithAuth.js
│   ├── useGuestGuard.jsx
│   └── useLoginRequired.jsx
├── mock/
│   ├── api.js
│   └── data.js
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── Announcements.jsx
│   │   ├── Comments.jsx
│   │   ├── CommunityDashboard.jsx
│   │   ├── CommunityPosts.jsx
│   │   ├── Content.jsx
│   │   ├── Genres.jsx
│   │   ├── Moderation.jsx
│   │   ├── Music.jsx
│   │   ├── MusicDashboard.jsx
│   │   ├── Playlists.jsx
│   │   ├── Reports.jsx
│   │   ├── Settings.jsx
│   │   ├── SuperDashboard.jsx
│   │   ├── Uploads.jsx
│   │   └── Users.jsx
│   ├── albums/
│   │   ├── AlbumDetailPage.jsx
│   │   └── AlbumsPage.jsx
│   ├── auth/
│   │   ├── ForgotPasswordPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── ResetPasswordPage.jsx
│   ├── charts/
│   │   └── ChartsPage.jsx
│   ├── community/
│   │   └── CommunityFeedPage.jsx
│   ├── library/
│   │   └── MyLibraryPage.jsx
│   ├── playlists/
│   │   ├── AllPlaylistsPage.jsx
│   │   └── PlaylistDetailPage.jsx
│   ├── premium/
│   │   └── PremiumPage.jsx
│   ├── profile/
│   │   ├── ArtistProfilePage.jsx
│   │   └── PersonalDashboardPage.jsx
│   ├── search/
│   │   └── SearchResultsPage.jsx
│   ├── tracks/
│   │   ├── NewReleasesPage.jsx
│   │   ├── SongDetailPage.jsx
│   │   ├── TopSongsPage.jsx
│   │   └── TrendingPage.jsx
│   └── upload/
│       └── UploadPage.jsx
├── shared/
│   └── ui/
│       ├── Footer.jsx
│       ├── Header.jsx
│       ├── LoginRequiredModal.jsx
│       ├── PageBackground.jsx
│       ├── ProgressBar.jsx
│       ├── Section.jsx
│       ├── Sidebar.jsx
│       └── Toast.jsx
├── utils/
│   └── guestHistoryService.js
├── widgets/
│   ├── layout/
│   │   ├── MainContent.jsx
│   │   └── MainLayout.jsx
│   └── music-player/
│       └── MusicPlayer.jsx
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

---

## 2. Giải Thích Kiến Trúc Bằng Ẩn Dụ

Để dễ hiểu, hãy hình dung hệ thống frontend này giống như **xây dựng một căn hộ cao cấp bằng Lego**.

Chúng ta không đổ tất cả đồ đạc vào một phòng rồi tìm dần khi cần. Thay vào đó, mọi thứ được chia lớp rõ ràng để:

- dễ tìm
- dễ thay
- dễ sửa
- dễ mở rộng

### `shared` - Vật liệu xây dựng dùng chung

Đây là lớp giống như:

- gạch, cát, đá
- hệ thống điện nước
- cửa, tay nắm, sơn tường

Trong dự án, `shared/ui` chứa các thành phần nền tảng dùng ở nhiều nơi như:

- `Header`
- `Footer`
- `Sidebar`
- `Toast`
- `LoginRequiredModal`

Nói đơn giản: đây là những món cơ bản, phần nào của căn hộ cũng có thể cần tới.

### `entities` - Các đối tượng chính

Đây là lớp giống như:

- chiếc giường
- cái bàn
- cái tủ

Chúng là các đối tượng có thể đứng độc lập, có danh tính rõ ràng.

Trong dự án hiện tại:

- `entities/post/ui/PostItem.jsx` là “một bài viết”
- `entities/track/ui/SongCard.jsx` là “một bài nhạc”

Những phần này không phải là cả màn hình, mà là các “đối tượng cốt lõi” của nghiệp vụ.

### `features` - Hành động hoặc tính năng cụ thể

Đây là lớp giống như các hoạt động diễn ra bên trong căn hộ:

- nấu ăn
- ngủ
- tắm
- mở nhạc
- tải bài hát lên hệ thống

Feature không phải là một món đồ, mà là **một hành vi có mục đích**.

Trong dự án:

- `features/upload/...` là nhóm chức năng tải nhạc lên
- `features/charts/...` là nhóm chức năng hiển thị, lọc và xếp hạng bảng xếp hạng

Nói theo ngôn ngữ đời thường: nếu `entities` là “đồ vật”, thì `features` là “việc chúng ta làm với những đồ vật đó”.

### `widgets` - Các khu vực lớn

Đây là lớp giống như:

- phòng khách
- phòng bếp
- khu giải trí

Mỗi khu vực lớn được ghép từ nhiều vật liệu, nhiều đồ vật và nhiều thao tác nhỏ.

Trong dự án:

- `widgets/layout/MainLayout.jsx` là khung lớn của ứng dụng
- `widgets/layout/MainContent.jsx` là khu vực nội dung chính
- `widgets/music-player/MusicPlayer.jsx` là khu vực trình phát nhạc

Đây là các khối giao diện có kích thước lớn hơn component thông thường, thường kết hợp nhiều phần lại với nhau.

### `pages` - Căn hộ hoàn chỉnh mà người dùng nhìn thấy

Đây là lớp cuối cùng, tương đương với:

- mặt bằng hoàn chỉnh của một căn hộ
- nơi người dùng thực sự bước vào và trải nghiệm

Trong dự án:

- `pages/community/CommunityFeedPage.jsx`
- `pages/charts/ChartsPage.jsx`
- `pages/upload/UploadPage.jsx`
- `pages/albums/AlbumsPage.jsx`

Người dùng không nhìn thấy “viên gạch” hay “ống nước”. Họ nhìn thấy **một căn phòng hoàn chỉnh**. Trong frontend cũng vậy: người dùng nhìn thấy **Page**.

---

## 3. Cách Các Lớp Phối Hợp Với Nhau

Nếu ví hệ thống là một căn hộ cao cấp, luồng xây dựng sẽ là:

1. `shared` cung cấp vật liệu và chi tiết dùng chung.
2. `entities` tạo ra các đối tượng nghiệp vụ chính.
3. `features` định nghĩa các hành động có ý nghĩa kinh doanh.
4. `widgets` ghép nhiều phần nhỏ thành các khu vực lớn.
5. `pages` lắp tất cả lại thành màn hình hoàn chỉnh cho người dùng.

Điều này giúp frontend không còn là một “mớ mã nguồn nằm lẫn vào nhau”, mà trở thành một hệ thống có thứ bậc, có trách nhiệm rõ ràng.

---

## 4. Tại Sao Lại Làm Vậy

### Lợi ích kỹ thuật

Kiến trúc này giúp:

- **sửa chỗ này không hỏng chỗ kia**
- dễ truy vết khi có lỗi
- dễ tái sử dụng lại các phần đã có
- dễ onboarding cho thành viên mới
- dễ mở rộng sản phẩm khi có thêm tính năng mới

Ví dụ:

- muốn đổi giao diện một bài post thì chủ yếu chạm vào `entities/post/ui/PostItem.jsx`
- muốn thay trải nghiệm upload thì tập trung vào `features/upload/...`
- muốn thay bố cục tổng thể thì xem `widgets/layout/...`

Không cần đập đi xây lại toàn bộ hệ thống chỉ để sửa một điểm nhỏ.

### Lợi ích kinh tế và quản trị

Với cách tách lớp này, chi phí bảo trì giảm đi vì:

- thời gian tìm đúng chỗ để sửa ngắn hơn
- nguy cơ ảnh hưởng dây chuyền thấp hơn
- khối lượng kiểm thử hồi quy giảm hơn so với kiến trúc lẫn lộn

Nói theo ngôn ngữ kinh doanh:

> Đây là cách làm giúp hệ thống linh hoạt hơn, thay đổi nhanh hơn, và giảm rủi ro khi sản phẩm tiếp tục mở rộng.

---

## 5. Ghi Chú Về Trạng Thái Hiện Tại

Dự án hiện đã chuyển dịch rõ ràng sang cấu trúc:

- phân tách theo nghiệp vụ
- chia tầng trách nhiệm
- tách page khỏi feature và entity
- gom các phần dùng chung vào `shared`

Một số thư mục như `components/admin`, `components/auth`, `components/body` vẫn còn tồn tại như các phần chuyển tiếp lịch sử của dự án. Điều này hoàn toàn bình thường trong một quá trình tái cấu trúc thực tế.

Điểm quan trọng là trục chính của hệ thống hiện nay đã rõ:

- `shared`
- `entities`
- `features`
- `widgets`
- `pages`

Đây chính là nền tảng tốt để tiếp tục phát triển lâu dài.

---

## 6. Kết Luận

Dự án frontend này **đã chuyển đổi thành công sang hướng Domain-Driven Design**, với cấu trúc ngày càng gần chuẩn **Feature-Sliced Design**.

Điều đó có nghĩa là:

- hệ thống đang được tổ chức xoay quanh nghiệp vụ thực tế
- code được chia nhỏ theo trách nhiệm rõ ràng
- việc mở rộng, bảo trì và thay đổi trong tương lai sẽ an toàn hơn nhiều

Nói ngắn gọn:

> Thay vì xây cả căn hộ như một khối bê tông khó sửa, dự án giờ đã được tổ chức như một công trình hiện đại: có bản vẽ, có tầng lớp, có chức năng rõ ràng, và có thể nâng cấp từng phần mà không phải phá toàn bộ.
