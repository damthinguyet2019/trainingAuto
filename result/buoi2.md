### 📝 Bài 1:

Mở file `demo-06-page-actions.spec.ts` → trả lời:

1. Module này test chức năng gì? 
2. Có bao nhiêu `test()`? Mỗi test làm gì?
3. Đánh dấu **A-A-A** vào 1 test bất kỳ
4. Tìm 1 dòng `expect()` và giải thích

test suite: Các hàm thao tác (page actions) cơ bản: textbox, checkbox, dropdown, hover, combobox
case 1:
- kiểm tra 1 ô textbox
- nhập nôi dung vào ô textbox , ví dụ : "Nội dung cần nhập", nhấn enter, expected: ô text sau khi nhập có chứa đúng nội dung đã nhập = "Nội dung cần nhập"
case 2: 
Nhập vào text tìm kiếm trong combobox: Task cần hoàn thành, nhấn enter, click vào ô được chọn . Expected: chọn được ô task cần hoàn thành
case 3:  
Nhập vào text: Task từ bàn phím , nhấn enter . Expected . Danh sách phần tử có độ dài xác định = 1
case 4
nhập Task để hover', nhấn enter, chờ phần tử hover chuột vào hiển thị và click. Expected . Danh sách phần tử có độ dài xác định = 1
case 5:
đi tới trang web: 'https://the-internet.herokuapp.com/dropdown, click vào ô dropdown chọn, Expected giá trị được chọn =1, click vào dropdown chọn lại, giá trị được chọn =2
case 6: 
đi tới trang 'https://the-internet.herokuapp.com/checkboxes', click vào check box đầu tiên. expected : checkbox đầu tiên được chọn 
Bỏ chọn checkbox đầu tiên, expected: checkbox đầu tiên không được tick chọn
--

### 📦 ARRANGE
### *Chuẩn bị*
- Login
- Điều hướng menu
- Chuẩn bị data

  test('ACT-06: page.locator().check() – Check vào checkbox', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

### 🎬 ACT
### *Thực hiện*
- `page.click()`
- `page.fill()`
- `page.selectOption()`

    // Lấy checkbox đầu tiên
    const checkbox1 = page.locator('input[type="checkbox"]').first();

    // Check vào checkbox (nếu chưa check)
    await checkbox1.check();

    
### ✅ ASSERT
### *Kiểm tra*
- `expect().toBeVisible()`
- `expect().toContainText()`
- `expect().toHaveCount()`

    await expect(checkbox1).toBeChecked();


### 🎬 ACT
### *Thực hiện*
- `page.click()`
- `page.fill()`
- `page.selectOption()`
    // Uncheck checkbox
    await checkbox1.uncheck();

    
### ✅ ASSERT
### *Kiểm tra*
- `expect().toBeVisible()`
- `expect().toContainText()`
- `expect().toHaveCount()`

    await expect(checkbox1).not.toBeChecked();
  });


