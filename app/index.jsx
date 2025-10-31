import { SafeAreaView } from 'react-native';
import ToDoForm from '../ToDoForm';
import ToDoList from '../ToDoList';

export default function IndexScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ToDoList />
      <ToDoForm />
    </SafeAreaView>
  );
}
