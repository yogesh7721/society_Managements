import React, { useState, useEffect } from 'react';
import {
    View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { TextInput, Button, Text, Card, HelperText } from 'react-native-paper';
import { useFormik } from 'formik';
import * as yup from 'yup';
import dayjs from 'dayjs';

// Mock DB – Replace with Redux or API calls
const mockGatePassDB = [];

const GatePass = () => {
    const [passes, setPasses] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const formik = useFormik({
        initialValues: {
            visitorName: '',
            purpose: '',
            visitDate: '',
            flatNumber: '',
        },
        validationSchema: yup.object({
            visitorName: yup.string().required('Visitor name required'),
            purpose: yup.string().required('Purpose required'),
            visitDate: yup.string().required('Visit date required'),
            flatNumber: yup.string().required('Flat number required'),
        }),
        onSubmit: (values, { resetForm }) => {
            const newPass = {
                ...values,
                id: Date.now(),
                createdAt: new Date(),
                status: 'Pending',
            };
            setPasses([newPass, ...passes]);
            Alert.alert('Success', 'Gate Pass Requested');
            resetForm();
            setShowForm(false);
        },
    });

    useEffect(() => {
        // Replace with API call if needed
        setPasses(mockGatePassDB);
    }, []);

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={{ flex: 1 }}>
            <ScrollView style={styles.container}>

                <Text style={styles.title}>Gate Pass Management</Text>

                {!showForm ? (
                    <Button mode="contained" onPress={() => setShowForm(true)} style={styles.button}>
                        Request New Gate Pass
                    </Button>
                ) : (
                    <>
                        <TextInput
                            label="Visitor Name"
                            mode="outlined"
                            value={formik.values.visitorName}
                            onChangeText={formik.handleChange('visitorName')}
                            onBlur={formik.handleBlur('visitorName')}
                            error={formik.touched.visitorName && !!formik.errors.visitorName}
                            style={styles.input}
                        />
                        <HelperText type="error" visible={formik.touched.visitorName && !!formik.errors.visitorName}>
                            {formik.errors.visitorName}
                        </HelperText>

                        <TextInput
                            label="Purpose"
                            mode="outlined"
                            value={formik.values.purpose}
                            onChangeText={formik.handleChange('purpose')}
                            onBlur={formik.handleBlur('purpose')}
                            error={formik.touched.purpose && !!formik.errors.purpose}
                            style={styles.input}
                        />
                        <HelperText type="error" visible={formik.touched.purpose && !!formik.errors.purpose}>
                            {formik.errors.purpose}
                        </HelperText>

                        <TextInput
                            label="Visit Date"
                            mode="outlined"
                            placeholder="YYYY-MM-DD"
                            value={formik.values.visitDate}
                            onChangeText={formik.handleChange('visitDate')}
                            onBlur={formik.handleBlur('visitDate')}
                            error={formik.touched.visitDate && !!formik.errors.visitDate}
                            style={styles.input}
                        />
                        <HelperText type="error" visible={formik.touched.visitDate && !!formik.errors.visitDate}>
                            {formik.errors.visitDate}
                        </HelperText>

                        <TextInput
                            label="Flat Number"
                            mode="outlined"
                            value={formik.values.flatNumber}
                            onChangeText={formik.handleChange('flatNumber')}
                            onBlur={formik.handleBlur('flatNumber')}
                            error={formik.touched.flatNumber && !!formik.errors.flatNumber}
                            style={styles.input}
                        />
                        <HelperText type="error" visible={formik.touched.flatNumber && !!formik.errors.flatNumber}>
                            {formik.errors.flatNumber}
                        </HelperText>

                        <Button mode="contained" onPress={formik.handleSubmit} style={styles.button}>
                            Submit Gate Pass
                        </Button>
                        <Button mode="outlined" onPress={() => setShowForm(false)} style={styles.cancelBtn}>
                            Cancel
                        </Button>
                    </>
                )}

                <View style={{ marginTop: 20 }}>
                    {passes.length > 0 ? (
                        passes.map((pass, index) => (
                            <Card key={index} style={styles.card}>
                                <Card.Content>
                                    <Text style={styles.cardTitle}>Visitor: {pass.visitorName}</Text>
                                    <Text>Flat: {pass.flatNumber}</Text>
                                    <Text>Purpose: {pass.purpose}</Text>
                                    <Text>Date: {dayjs(pass.visitDate).format('YYYY-MM-DD')}</Text>
                                    <Text>Status: <Text style={{ color: getStatusColor(pass.status) }}>{pass.status}</Text></Text>
                                </Card.Content>
                            </Card>
                        ))
                    ) : (
                        <Text style={{ textAlign: 'center', color: '#9CA3AF', marginTop: 30 }}>
                            No Gate Passes Found
                        </Text>
                    )}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const getStatusColor = (status) => {
    switch (status) {
        case 'Approved': return 'green';
        case 'Rejected': return 'red';
        case 'Pending': return 'orange';
        default: return 'black';
    }
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#f1f5f9',
        flex: 1,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: 20,
    },
    input: {
        marginBottom: -10,
    },
    button: {
        marginTop: 20,
        backgroundColor: '#2e7d32',
    },
    cancelBtn: {
        marginTop: 10,
        borderColor: '#888',
    },
    card: {
        backgroundColor: '#fff',
        marginVertical: 10,
        padding: 16,
        borderRadius: 12,
        elevation: 4,
    },
    cardTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 4,
    },
});

export default GatePass;
