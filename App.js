import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { theme } from "./colors";
import { useState, useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TodoItem from "./TodoItem";

const STORAGE_KEY_TODO = "@todo";
const STORAGE_KEY_WORKING = "@working";

export default function App() {
  const [working, setWorking] = useState(true);
  const [text, setText] = useState("");
  const [editingKey, setEditingKey] = useState("");
  const [todos, setTodos] = useState({});
  useEffect(() => {
    loadTodos();
    loadWorking();
    //clearAllData();
  }, []);
  useEffect(() => {
    if (editingKey) {
      inputRef.current?.focus();
    }
  }, [editingKey]);
  const inputRef = useRef(null);
  const travel = () => {
    setWorking(false);
    saveWorking(false);
  };
  const work = () => {
    setWorking(true);
    saveWorking(true);
  };
  // Todos
  const onChangeText = (payload) => setText(payload);
  const saveTodos = async (toSave) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_TODO, JSON.stringify(toSave));
    } catch (e) {
      console.log(e);
    }
  };
  const loadTodos = async () => {
    try {
      const s = await AsyncStorage.getItem(STORAGE_KEY_TODO);
      if (s) {
        setTodos(JSON.parse(s));
      }
    } catch (e) {
      console.log(e);
    }
  };
  const addTodo = async () => {
    if (text === "") return;
    const newTodos = {
      ...todos,
      [Date.now()]: { text, working, checked: false },
    };
    setTodos(newTodos);
    await saveTodos(newTodos);
    setText("");
  };
  const deleteTodo = (key) => {
    if (Platform.OS === "web") {
      const ok = confirm("Do you want to delete it?");
      if (ok) {
        const newTodos = { ...todos };
        delete newTodos[key];
        setTodos(newTodos);
        saveTodos(newTodos);
      }
    } else {
      Alert.alert("Delete Todo", "Are you sure?", [
        { text: "Cancel" },
        {
          text: "OK",
          onPress: async () => {
            const newTodos = { ...todos };
            delete newTodos[key];
            setTodos(newTodos);
            saveTodos(newTodos);
          },
          style: "destructive",
        },
      ]);
    }
    return;
  };
  const checkTodo = (key) => {
    const newTodos = { ...todos };
    newTodos[key].checked = !newTodos[key].checked;
    console.log(newTodos[key].checked);
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  //Working
  const saveWorking = async (isWorking) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY_WORKING,
        JSON.stringify(isWorking)
      );
    } catch (e) {
      console.log(e);
    }
  };
  const loadWorking = async () => {
    try {
      const s = await AsyncStorage.getItem(STORAGE_KEY_WORKING);
      if (s) {
        setWorking(JSON.parse(s));
      }
    } catch (e) {
      console.log(e);
    }
  };

  //수정
  const updateTodo = (newText) => {
    const newTodos = { ...todos };
    newTodos[editingKey].text = newText;
    setTodos(newTodos);
    saveTodos(newTodos);
    setEditingKey("");
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.clear();
      console.log("All data cleared successfully");
    } catch (error) {
      console.error("Error clearing data: ", error);
    }
  };
  console.log(todos);
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <TouchableOpacity onPress={work}>
          <Text
            style={{
              ...styles.btnText,
              color: working ? "white" : theme.grey,
            }}
          >
            Work
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={travel}>
          <Text
            style={{
              ...styles.btnText,
              color: !working ? "white" : theme.grey,
            }}
          >
            Travel
          </Text>
        </TouchableOpacity>
      </View>
      <TextInput
        onSubmitEditing={addTodo}
        onChangeText={onChangeText}
        value={text}
        placeholder={working ? "Add a ToDo" : "Where do you want to go?"}
        returnKeyType="done"
        style={styles.input}
      ></TextInput>
      <ScrollView>
        {Object.keys(todos).map((key) =>
          todos[key].working === working ? (
            <TodoItem
              key={key}
              todo={todos[key]}
              isEditing={editingKey === key}
              onStartEdit={() => {
                setEditingKey(key);
              }}
              onSubmitEdit={(newText) => updateTodo(newText)}
              onCheck={() => checkTodo(key)}
              onDelete={() => deleteTodo(key)}
              inputRef={inputRef}
            ></TodoItem>
          ) : null
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
    paddingHorizontal: 20,
  },
  header: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 100,
  },
  btnText: {
    fontSize: 38,
    fontWeight: 600,
  },
  input: {
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginVertical: 20,
    fontSize: 18,
  },
});
