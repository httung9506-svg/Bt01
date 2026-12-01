import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  Alert,
  StyleSheet
} from 'react-native';

export default function App() {
  const [result, setResult] = useState('');

  // Nút Lưu thông tin
  const saveInfo = () => {
    setResult('Đã lưu thông tin thành công');

    Alert.alert(
      'Thông báo',
      'Lưu thông tin thành công!'
    );
  };

  // Nút Xóa dữ liệu
  const deleteData = () => {
    Alert.alert(
      'Xác nhận',
      'Bạn có muốn xóa dữ liệu không?',
      [
        {
          text: 'Hủy bỏ',
          onPress: () => setResult('Bạn đã hủy xóa dữ liệu'),
        },
        {
          text: 'Đồng ý',
          onPress: () => setResult('Dữ liệu đã được xóa'),
        },
      ]
    );
  };

  // Nút Thoát
  const exitApp = () => {
    Alert.alert(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc?',
      [
        {
          text: 'Hủy bỏ',
          onPress: () => setResult('Bạn đã hủy thoát'),
        },
        {
          text: 'Đồng ý',
          onPress: () => setResult('Bạn đã chọn thoát ứng dụng'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AlertApp</Text>

      <View style={styles.button}>
        <Button
          title="Lưu thông tin"
          onPress={saveInfo}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Xóa dữ liệu"
          onPress={deleteData}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Thoát"
          onPress={exitApp}
        />
      </View>

      <Text style={styles.result}>
        Kết quả: {result || 'Chưa có lựa chọn'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: 'black',
  },

  button: {
    marginBottom: 15,
  },

  result: {
    marginTop: 20,
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
  },
});
