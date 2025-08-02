

import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Dimensions } from 'react-native';
import { TextInput, Button, MD3Colors } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useTenantLoginMutation } from '../../mobileRedux/mobileApi/TenantApi';
import { useFormik } from 'formik';
import * as yup from 'yup';
import AsyncStorage, { } from '@react-native-async-storage/async-storage'
import { useEffect } from 'react';

const { width } = Dimensions.get('window');

const TenantLogin = () => {
    const { navigate } = useNavigation();
    const [tenantLogin, { isError, error, isSuccess, isLoading, data }] = useTenantLoginMutation();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema: yup.object({
            email: yup.string().required("Enter Email").email("Enter Valid Email"),
            password: yup.string().required("Enter Password"),
        }),
        onSubmit: async (values, { resetForm }) => {
            try {
                const response = await tenantLogin(values).unwrap();
                console.log("Login Success", response);
                resetForm();
            } catch (err) {
                console.error("Login Error", err);
            }
        }
    });

    // useEffect(() => {
    //     AsyncStorage.getItem('user').then(() => navigate('bottom')).catch((err) => console.log('Fetech Error', err))
    // })

    useEffect(() => {
        if (isSuccess) {
            const x = async () => {
                await AsyncStorage.setItem("user", JSON.stringify(data.result))
                console.log("on successfully login", data);

            }
            x()
            navigate("bottom");
        }
    }, [isSuccess, navigate]);

    return (
        <ImageBackground
            source={{
                uri: "https://images.unsplash.com/photo-1556983852-43bf21186b2a?auto=format&fit=crop&w=1080&q=80"
            }}
            style={styles.background}
            resizeMode="cover"
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.overlay}
            >
                <ScrollView contentContainerStyle={styles.scroll}>
                    <View style={styles.card}>
                        <Text style={styles.title}>Welcome to MySociety</Text>

                        {/* {isError && (
                            <Text style={{ color: 'red', marginBottom: 10 }}>
                                {error?.data?.message || "Login failed. Please try again."}
                            </Text>
                        )} */}
                        <View>
                            <View>
                                {isError && <Text>  error ahe{JSON.stringify(error, null, 2)}</Text>}
                                {isSuccess && <Text style={{ color: "white" }}> SUCCESS</Text>}
                            </View>
                        </View>

                        <TextInput
                            value={formik.values.email}
                            onChangeText={formik.handleChange("email")}
                            onBlur={formik.handleBlur("email")}
                            error={formik.touched.email && !!formik.errors.email}
                            label="Email"
                            mode="outlined"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            left={<TextInput.Icon icon="email" />}
                            style={styles.input}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <Text style={{ color: MD3Colors.error50 }}>{formik.errors.email}</Text>
                        )}

                        <TextInput
                            value={formik.values.password}
                            onChangeText={formik.handleChange("password")}
                            onBlur={formik.handleBlur("password")}
                            error={formik.touched.password && !!formik.errors.password}
                            label="Password"
                            mode="outlined"
                            secureTextEntry
                            left={<TextInput.Icon icon="lock" />}
                            style={styles.input}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <Text style={{ color: MD3Colors.error50 }}>{formik.errors.password}</Text>
                        )}

                        <Button
                            mode="contained"
                            style={styles.button}
                            onPress={formik.handleSubmit}
                            loading={isLoading}
                            disabled={isLoading}
                        >
                            Log In
                        </Button>

                        <TouchableOpacity onPress={() => navigate('SignupScreen')}>
                            <Text style={styles.signup}>Don't have an account? Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ImageBackground>
    );
};

export default TenantLogin;

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    scroll: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 8,
    },
    title: {
        fontSize: 26,
        color: 'black',
        fontWeight: 'bold',
        marginBottom: 24,
        textAlign: 'center',
    },
    input: {
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#2e7d32',
        marginTop: 10,
    },
    signup: {
        marginTop: 16,
        color: 'blue',
        textAlign: 'center',
    },
});
