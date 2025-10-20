export default function Home() {
  return (
    <div
      style={{
        background: "#fff",
        padding: 24,
        borderRadius: 12,
        boxShadow: "0 2px 12px rgba(0,0,0,.08)",
        lineHeight: 1.5,
      }}
    >
      <h2 style={{ marginTop: 0 }}>Bài thực hành 02:</h2>

      <ul>
        <li>
          <b>Mục tiêu:</b> Áp dụng các kiến thức liên quan đến React trong lập trình web:
          Props, State, Lifecycle, Axios, Typescript, React-Router
        </li>
        <li>
          <b>Thời gian làm bài:</b> từ 08h15 đến 11h45, sinh viên tạo repo trên Github,
          đặt tên là <code>TH02_Mã sinh viên</code>, vd: <code>TH02_B24DCCC014</code>
        </li>
        <li>
          <b>Push code</b> lên github và add thầy vào repo (tài khoản github:
          nhannv@ptit.edu.vn)
        </li>
      </ul>

      <p><b>Bài 1: Ứng dụng thời tiết</b></p>
      <ul>
        <li>
          Sinh viên sử dụng axios để lấy dữ liệu qua địa chỉ{" "}
          <code>https://wttr.in/tenThanhPho?format=j1</code>, trong đó{" "}
          <code>tenThanhPho</code> là tên thành phố do người dùng nhập vào
        </li>
        <li>Hiển thị kết quả là thông tin thời tiết của thành phố (Nhiệt độ, tình trạng thời tiết)</li>
      </ul>

      <p><b>Bài 2: Ứng dụng danh sách sinh viên</b></p>
      <ul>
        <li>
          Sử dụng axios để lấy dữ liệu danh sách sinh viên qua{" "}
          <code>https://jsonplaceholder.typicode.com/users</code>
        </li>
        <li>Hiển thị danh sách sinh viên gồm các thông tin (Họ tên, email)</li>
        <li>Khi click vào 1 sinh viên thì hiển thị chi tiết (dùng React Router)</li>
      </ul>

      <p><b>Bài 3: Ứng dụng xem tin tức</b></p>
      <ul>
        <li>
          Sử dụng axios để lấy dữ liệu tin tức qua{" "}
          <code>https://api.spaceflightnewsapi.net/v4/articles?limit=10</code>
        </li>
        <li>Hiển thị danh sách tin tức gồm các thông tin (Ảnh, tiêu đề, mô tả, link tin gốc, ngày đăng)</li>
      </ul>

      <p>
        <b>Yêu cầu:</b> Toàn bộ bài sử dụng Typescript, bắt buộc sử dụng các thư viện:
        <code> axios</code>, <code>react-router-dom</code>, cả 3 bài trong cùng 1 project,
        mỗi bài là một component.
      </p>
    </div>
  );
}
