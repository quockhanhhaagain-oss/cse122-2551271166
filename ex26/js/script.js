/* ==========================================================================
   Bài 26 - Xử lý đăng ký Câu lạc bộ Lập trình Web
   Kiểm tra tính hợp lệ của biểu mẫu, hiển thị kết quả và xóa kết quả khi nhập lại.
   ========================================================================== */
(() => {
  'use strict';

  const form = document.querySelector('#frmClb');
  const resultBox = document.querySelector('#ketQua');

  if (!form || !resultBox) {
    return;
  }

  const fields = {
    hoTen: form.elements.hoTen,
    maSv: form.elements.maSv,
    lop: form.elements.lop,
  };

  const getSelectedSkill = () =>
    form.querySelector('input[name="kn"]:checked')?.value ?? '';

  const hideResult = () => {
    resultBox.classList.add('d-none');
    resultBox.textContent = '';
  };

  const showResult = () => {
    const hoTen = fields.hoTen.value.trim();
    const maSv = fields.maSv.value.trim();
    const lop = fields.lop.value;
    const skill = getSelectedSkill();

    resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${skill}`;
    resultBox.classList.remove('d-none');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      hideResult();
      form.reportValidity();
      return;
    }

    showResult();
  });

  form.addEventListener('reset', hideResult);

  // Khi người dùng sửa lại thông tin sau lúc đăng ký thành công thì ẩn thông báo cũ
  form.addEventListener('input', () => {
    if (!resultBox.classList.contains('d-none')) {
      hideResult();
    }
  });
})();
