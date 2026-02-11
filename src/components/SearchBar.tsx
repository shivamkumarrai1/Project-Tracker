import React from "react";
import { TextInput, View } from "react-native";

type Props = {
    value: string;
    onChange: (text: string) => void;
    status: string | null;
    onStatusChange: (status: string | null) => void;
};


export default function SearchBar({ value, onChange }: Props) {
    return (
        <View style={{ padding: 8 }}>
            <TextInput
                placeholder="Search by project or client..."
                value={value}
                onChangeText={onChange}
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    padding: 8,
                    borderRadius: 4,
                }}
            />
        </View>
    );
}
