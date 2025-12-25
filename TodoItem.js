import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from "react-native";
import { theme } from "./colors";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Feather from "@expo/vector-icons/Feather";
import { useState } from "react";

export default function TodoItem({
  todo,
  isEditing,
  onStartEdit,
  onSubmitEdit,
  onCheck,
  onDelete,
  inputRef,
}) {
  const [editingText, setEditingText] = useState(todo.text);
  return isEditing === false ? (
    <View style={styles.todo}>
      <Text
        style={[
          styles.todoText,
          todo.checked ? styles.checked : styles.unchecked,
        ]}
      >
        {todo.text}
      </Text>
      <View style={styles.btnContainer}>
        {/* 체크 버튼 */}
        <TouchableOpacity style={styles.btn} onPress={onCheck}>
          {todo.checked === true ? (
            <FontAwesome5 name="check-square" size={20} color={theme.grey} />
          ) : (
            <FontAwesome5
              name="check-square"
              size={20}
              color={theme.lightGrey}
            />
          )}
        </TouchableOpacity>
        {/* 수정 버튼 */}
        <TouchableOpacity style={styles.btn} onPress={onStartEdit}>
          <Feather name="edit-3" size={20} color={theme.lightGrey} />
        </TouchableOpacity>
        {/* 삭제 버튼 */}
        <TouchableOpacity style={styles.btn} onPress={onDelete}>
          <FontAwesome name="trash-o" size={20} color={theme.lightGrey} />
        </TouchableOpacity>
      </View>
    </View>
  ) : (
    <View style={styles.todoEditing}>
      <TextInput
        onChangeText={setEditingText}
        onSubmitEditing={() => {
            onSubmitEdit(editingText);
        }}
        style={styles.textEditing}
        value={editingText}
        ref={inputRef}
      ></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  todo: {
    backgroundColor: theme.todoBg,
    marginBottom: 10,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  todoText: {
    fontSize: 16,
    fontWeight: 500,
  },
  todoEditing: {
    backgroundColor: "white",
    marginBottom: 10,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textEditing: {
    fontSize: 16,
    fontWeight: 500,
  },
  checked: {
    color: theme.grey,
    textDecorationLine: "line-through",
  },
  unchecked: {
    color: "white",
  },
  btnContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  btn: {
    marginLeft: 10,
  },
});
