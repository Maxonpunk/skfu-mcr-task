import { StyleSheet, Text, View } from 'react-native';

type Props = {
    ip: string;
};

export default function IpViewer({ ip }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Ваш IP-адрес:</Text>
            <Text style={styles.ip}>{ip}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 20,
    },
    label: {
        color: '#a0a0a0',
        fontSize: 16,
        marginBottom: 8,
    },
    ip: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: 'bold',
    },
});