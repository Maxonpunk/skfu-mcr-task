import { useState } from 'react';
import { StyleSheet, Text, View, Pressable, SafeAreaView } from 'react-native';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import IpViewer from '../components/IpViewer';
import Spinner from '../components/Spinner';

export default function Index() {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleShowIp = async () => {
    setIsLoading(true);
    setError(null);
    setIp(null);

    try {
      const fetchedIp = await getIpApi();
      setIp(fetchedIp);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла неизвестная ошибка');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Мой IP</Text>
        
        <View style={styles.resultContainer}>
          {isLoading && <Spinner />}
          {error && <Text style={styles.error}>{error}</Text>}
          {ip && <IpViewer ip={ip} />}
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.button, 
            pressed && styles.buttonPressed
          ]} 
          onPress={handleShowIp}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Загрузка...' : 'Показать мой IP'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2e',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 40,
  },
  resultContainer: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  error: {
    color: '#ff6b6b',
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#89b4fa',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: '100%',
    maxWidth: 300,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#74a8e8',
  },
  buttonText: {
    color: '#1e1e2e',
    fontSize: 18,
    fontWeight: 'bold',
  },
});