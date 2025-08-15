import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput } from "react-native";

export default function Index() {
	return (
		<ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white">
			<View className="flex-1 items-center justify-center px-4 py-8">
				{/* Logo */}
				<Image
					source={require("../assets/logo.png")}
					style={{ width: 128, height: 128 }}
					className="mb-6"
					resizeMode="contain"
				/>

				{/* Title */}
				<Text className="text-xl font-bold mb-6">Select Student</Text>

				{/* Student Input Rows */}
				<View className="w-full items-center space-y-3">
					<StudentRow />
					<StudentRow />
				</View>
			</View>
		</ScrollView>
	);
}

function StudentRow() {
	const [name, setName] = useState("");

	return (
		<View className="flex-row items-center justify-between bg-gray-100 rounded-lg p-4 w-80">
			<TextInput
				value={name}
				onChangeText={setName}
				placeholder="Enter student name"
				className="flex-1 mr-3 outline-none"
			/>
			<TouchableOpacity>
				<Text className="text-green-500 font-medium">Select</Text>
			</TouchableOpacity>
		</View>
	);
}
