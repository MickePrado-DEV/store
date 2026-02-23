import * as SecureStore from 'expo-secure-store';
import { Alert } from 'react-native';

export class SecureStorageAdapter {
  static async setItem(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Failed to save data to secure storage:', error);
      Alert.alert('Error', 'Failed to save data to secure storage');
    }
  }

  static async getItem(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Failed to get data from secure storage:', error);
      Alert.alert('Error', 'Failed to get data from secure storage');
      return null;
    }
  }

  static async deleteItem(key: string) {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Failed to delete data');
    }
  }
}
