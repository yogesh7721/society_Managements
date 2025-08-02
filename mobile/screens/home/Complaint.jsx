import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert, TouchableOpacity, RefreshControl } from 'react-native';
import { TextInput, Button, Text, HelperText, Card, Icon } from 'react-native-paper';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { Picker } from '@react-native-picker/picker';
import { useLazyGetTenantSelfComplaintQuery, useTenantComplaintMutation } from '../../mobileRedux/mobileApi/TenantApi';
import dayjs from 'dayjs'
import { useNavigation } from '@react-navigation/native';

const ComplaintPage = () => {
    const [createComplain, { isSuccess, isError, isLoading, error }] = useTenantComplaintMutation()
    const [getComplaint, { data, error: Error, loading: isLoadings }] = useLazyGetTenantSelfComplaintQuery()

    const [showForm, setShowForm] = useState(false);

    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
        },
        validationSchema: yup.object({
            title: yup.string().required('Title is required'),
            description: yup.string().required('Description is required'),
        }),
        onSubmit: (values, { resetForm }) => {
            createComplain(values)
                .unwrap()
                .then(() => {
                    Alert.alert('Complaint Submitted', 'We will resolve your issue soon.');
                    resetForm();
                    setShowForm(false);
                })
                .catch((err) => {
                    console.error('Error submitting complaint:', err);
                    Alert.alert('Error', 'Failed to submit complaint. Please try again.');
                });
        },

    });
    useEffect(() => {
        getComplaint()
    }, [])

    return (
        <ScrollView refreshControl={<RefreshControl refreshing={isLoading} onRefresh={getComplaint} />} >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >

                <View style={styles.center}>
                    {/* <Text style={styles.errorText}>Error fetching notices</Text> */}

                </View>
                <ScrollView contentContainerStyle={styles.container}>
                    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 20, marginLeft: 16 }}>
                        <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1f2937' }}>Raise a Complaint</Text>
                    </View>

                    {!showForm ? (
                        <Button mode="contained" onPress={() => setShowForm(true)} style={styles.button}>
                            Raise Complaint
                        </Button>
                    ) : (
                        <>

                            {/* Title */}
                            <TextInput
                                label="Complaint Title"
                                mode="outlined"
                                value={formik.values.title}
                                onChangeText={formik.handleChange('title')}
                                onBlur={() => formik.setFieldTouched('title')}
                                error={formik.touched.title && !!formik.errors.title}
                                style={styles.input}
                            />
                            <HelperText type="error" visible={formik.touched.title && !!formik.errors.title}>
                                {formik.errors.title}
                            </HelperText>

                            <TextInput
                                label="Description"
                                mode="outlined"
                                multiline
                                numberOfLines={4}
                                value={formik.values.description}
                                onChangeText={formik.handleChange('description')}
                                onBlur={() => formik.setFieldTouched('description')}
                                error={formik.touched.description && !!formik.errors.description}
                                style={[styles.input, { height: 120 }]}
                            />
                            <HelperText type="error" visible={formik.touched.description && !!formik.errors.description}>
                                {formik.errors.description}
                            </HelperText>

                            {/* Submit */}
                            <Button mode="contained" onPress={formik.handleSubmit} style={styles.button}>
                                Submit Complaint
                            </Button>

                            {/* Cancel */}
                            <Button
                                mode="outlined"
                                onPress={() => {
                                    formik.resetForm();
                                    setShowForm(false);
                                }}
                                style={styles.cancelBtn}
                            >
                                Cancel
                            </Button>
                        </>

                    )}
                    {data?.result?.length > 0 ? (
                        data.result.map((item, index) => (
                            <Card key={index} style={styles.card}>
                                <Text style={styles.cardHeader}>{`Complaint ${index + 1}`}</Text>
                                <Text style={styles.cardContent}>Name : {item.tenantId.name}</Text>
                                <Text style={styles.cardContent}>Date : {item.createdAt}</Text>
                                <Card.Content>
                                    <Text style={styles.cardLabel}>{`Title: ${item.title}`}</Text>
                                    <Text style={styles.cardLabel}>{`Flat: ${item.tenantId.flatNumber}`}</Text>
                                    <Text style={styles.cardLabel}>Description: {item.description}</Text>
                                    <Text
                                        style={[
                                            styles.cardLabel,
                                            { color: item.status === 'Complete' ? 'green' : item.status === 'Rejected' ? 'red' : item.status === 'Processing' ? 'orange' : 'black', },
                                        ]}
                                    >
                                        Status: {item.status}
                                    </Text>

                                    {/* "Pending", "Processing", "Complete", "Rejected" */}
                                </Card.Content>
                                <Text>
                                    {JSON.stringify(data.result.lenght, null, 2)}
                                </Text>
                            </Card>
                        ))
                    ) : <>
                        <Text style={{ marginTop: 20, textAlign: 'center', color: '#9CA3AF' }}>No complaints found.</Text>

                    </>}



                </ScrollView>
            </KeyboardAvoidingView >
        </ScrollView>
    );
};

export default ComplaintPage;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingTop: 10,
        flexGrow: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginVertical: 20,
        textAlign: 'center',
    },
    input: {
        marginBottom: -20,
    },
    button: {
        marginTop: 25,
        backgroundColor: '#2e7d32',
    },
    cancelBtn: {
        marginTop: 10,
        borderColor: '#888',
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151',
        marginBottom: 4,
        marginTop: 10,
    },
    pickerWrapper: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 4,
        marginBottom: -10,
    },
    picker: {
        height: 40,
    },
    errorBorder: {
        borderColor: 'red',
    },
    card: {
        marginVertical: 15,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        padding: 20,
        marginHorizontal: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    cardLabel: {
        fontWeight: 'bold',
        marginTop: 15,
        marginLeft: 1,
        color: '#374151',
        fontSize: 14,
    },
    cardContent: {
        fontWeight: 'bold',
        marginTop: 8,
        marginLeft: 15,
        color: '#374151',
        fontSize: 16,
    },
    cardHeader: {
        fontWeight: 'bold',
        color: '#1F2937',
        fontSize: 18,
        marginBottom: 10,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
});
