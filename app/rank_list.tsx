import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";

const rank_list = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [rankList, setRankList] = useState<Array<any>>([]);

  const getRankList = async () => {
    setLoading(true);
    try {
      const response: any = await axios.get(
        "http://192.168.1.3:9099/students"
      );
      setRankList(response.data);
    } catch (error) {
      console.log("Error fetching rank list:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRankList();
  }, []);

  return (
    <View style={styles.myview}>
      <Text style={styles.heading}>Rank List</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={rankList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={styles.points}>Points: {item.points}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default rank_list;

const styles = StyleSheet.create({
  myview: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  email: {
    fontSize: 14,
    color: "#666",
    marginVertical: 4,
  },
  points: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0066cc",
  },
});
