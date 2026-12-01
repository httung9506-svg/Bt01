# BÀI 3: SỬ DỤNG CÁC API – ALERTAPP

## 1. Giới thiệu

AlertApp là ứng dụng React Native sử dụng Alert API để hiển thị thông báo và xác nhận các thao tác của người dùng.

## 2. Link ứng dụng

- Expo Snack: https://snack.expo.dev/@tung9506/alertapp
- GitHub: https://github.com/httung9506-svg/Bt01

## 3. Chức năng

- **Lưu thông tin:** Hiển thị thông báo lưu thành công.
- **Xóa dữ liệu:** Hiển thị hộp thoại xác nhận gồm Đồng ý và Hủy bỏ.
- **Thoát:** Hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
- Hiển thị kết quả lựa chọn của người dùng trên giao diện.

## 4. Các API và thành phần sử dụng

- `View`: Tạo bố cục giao diện.
- `Text`: Hiển thị văn bản.
- `Button`: Tạo các nút chức năng.
- `Alert`: Hiển thị thông báo và hộp thoại xác nhận.
- `useState`: Quản lý kết quả lựa chọn.
- `StyleSheet`: Định dạng giao diện.

## 5. Các đoạn code chính

### Lưu thông tin

```javascript
const saveInfo = () => {
  setResult('Đã lưu thông tin thành công');

  Alert.alert(
    'Thông báo',
    'Lưu thông tin thành công!'
  );
};
```

### Xóa dữ liệu

```javascript
const deleteData = () => {
  Alert.alert(
    'Xác nhận',
    'Bạn có muốn xóa dữ liệu không?',
    [
      {
        text: 'Hủy bỏ',
        onPress: () =>
          setResult('Bạn đã hủy xóa dữ liệu'),
      },
      {
        text: 'Đồng ý',
        onPress: () =>
          setResult('Dữ liệu đã được xóa'),
      },
    ]
  );
};
```

### Thoát

```javascript
const exitApp = () => {
  Alert.alert(
    'Xác nhận thoát',
    'Bạn có muốn kết thúc phiên làm việc?',
    [
      {
        text: 'Hủy bỏ',
        onPress: () =>
          setResult('Bạn đã hủy thoát'),
      },
      {
        text: 'Đồng ý',
        onPress: () =>
          setResult('Bạn đã chọn thoát ứng dụng'),
      },
    ]
  );
};
```

## 6. Hình ảnh minh chứng

### Giao diện chính

![Giao diện AlertApp](images/giaodien.png)

### Chức năng lưu thông tin

![Lưu thông tin](images/luuthongtin.png)

### Chức năng xóa dữ liệu

![Xóa dữ liệu](images/xoadulieu.png)

### Chức năng thoát

![Thoát](images/thoat.png)

## 7. Kết luận

Ứng dụng AlertApp đã hoàn thành các yêu cầu bài thực hành sử dụng Alert API trong React Native, hỗ trợ thông báo, xác nhận thao tác và hiển thị kết quả lựa chọn của người dùng.
