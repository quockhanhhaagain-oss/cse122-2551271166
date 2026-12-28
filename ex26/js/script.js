// Bài 26: đăng ký tại trình duyệt, không gửi dữ liệu đến máy chủ.
(() => {
  'use strict';

  const form = document.querySelector('#frmClb');
  const resultBox = document.querySelector('#ketQua');

  const hideResult = () => {
    resultBox.classList.add('d-none');
    resultBox.textContent = '';
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      hideResult();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const hoTen = data.get('hoTen').trim();
    const maSv = data.get('maSv').trim();
    const lop = data.get('lop');
    const kn = data.get('kn');

    resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kn}`;
    resultBox.classList.remove('d-none');
  });

  // Xóa kết quả cũ khi sửa thông tin hoặc khôi phục giá trị mặc định.
  form.addEventListener('input', hideResult);
  form.addEventListener('reset', hideResult);
})();
