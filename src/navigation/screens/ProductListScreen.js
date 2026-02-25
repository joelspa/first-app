import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

// stateview
// api (fetchProducts)
// ScenarioPicker
import StateView from '../../components/StateView';
import { fetchProducts } from '../../services/api';
import ScenarioPicker from '../../components/ScenarioPicker';


const SCENARIOS = [
    { value: 'success', label: 'Contiene Datos' },
    { value: 'empty', label: 'Vacio' },
    { value: 'error', label: 'Error en API' },
]

export default function ProductListScreen() {
    const [status, setStatus] = useState('idle');
    const [products, setProducts] = useState([]);
    const [errorMsg, setErrorMsg] = useState('')
    const [scenario, setScenario] = useState('success')

    const load = async () => {
        setStatus('loading');
        setProducts([]);
        setErrorMsg('');
        try {
            const data = await fetchProducts(scenario);
            setProducts(data);
            setStatus(data.length === 0 ? 'empty' : 'success')
        } catch (error) {
            setStatus('error');
            setErrorMsg(error.message || 'Error desconocido')
        }
    };
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/**/}
                <ScenarioPicker options={SCENARIOS} selected={scenario} onSelect={(val) => { setScenario(val); setStatus('idle'); }} />

                <TouchableOpacity
                    style={[styles.button, status === 'loading' && styles.buttonDisabled]}
                    onPress={load}
                    disabled={status === 'loading'}>
                    <Text style={styles.buttonText}>
                        {status === 'loading' ? 'Cargando...' : 'Cargar Productos'}
                    </Text>
                </TouchableOpacity>
                {/*Estados de pantalla*/}
                {status === 'idle' && (
                    <View>
                        <Text>Presione el botón para cargar productos</Text>
                    </View>
                )}
                {
                    status === 'loading' && (
                        <StateView type="loading"
                            message="Cargando productos..." />
                    )}
                {
                    status === 'empty' && (
                        <StateView
                            type="empty"
                            message="No hay productos disponibles en este momento. Intenta mas tarde"
                        />
                    )}
                {
                    status === 'error' && (
                        <StateView
                            type="error"
                            message={errorMsg}
                            onRetry={load}
                        />
                    )}
                {status === 'success' && (
                    <FlatList
                        data={products}
                        keyExtractor={item => item.id}
                        contentContainerStyle={{ gap: 10 }}
                        renderItem={({ item }) => (
                            <View style={styles.productItem}>
                                <Text style={styles.productEmoji}>{item.emoji}</Text>
                                <View style={styles.productInfo}>
                                    <Text>{item.name}</Text>
                                    <Text>{item.category}</Text>
                                </View>
                                <Text>${item.price}</Text>
                            </View>
                        )}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    container: { flex: 1, padding: 16 },
    button: {
        backgroundColor: '#6200ee',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 16
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
    buttonDisabled: {
        backgroundColor: '#99999982',
    },
    productItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f8f8f8',
        borderRadius: 10,
        padding: 12,
    },
    productEmoji: {
        fontSize: 24,
        marginRight: 10,
    },
    productInfo: {
        flex: 1,
    },

})
