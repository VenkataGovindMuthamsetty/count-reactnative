import { useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const index = () => {
  const [count, setCount] = useState(0);
  const onIncrement = () => {
    setCount(count + 1);
  };
  const onReset = () => {
    setCount(0);
  };
  const onDecrement = () => {
    setCount(count - 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{count}</Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Increment"
          onPress={onIncrement}
          style={StyleSheet.incrementbutton}
          color="blue"
        />
        <Button
          title="Reset"
          onPress={onReset}
          style={StyleSheet.resetbutton}
          color="lightgreen"
        />
        <Button
          title="Decrement"
          onPress={onDecrement}
          style={StyleSheet.decrementbutton}
          color="red"
        />
      </View>
    </View>
  );
};
export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "red",
    fontSize: 50,
    padding: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    padding: 10,
    marginTop: 20,
  },
  incrementbutton: {
    padding: 10,
    borderRadius: 15,
  },
  decrementbutton: {
    padding: 10,
    borderRadius: 5,
  },
  resetbutton: {
    padding: 10,
    borderRadius: 5,
  },
});
