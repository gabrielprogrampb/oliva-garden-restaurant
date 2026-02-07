import { supabase } from './client';

export type UserProfile = {
    id: string;
    email: string;
    full_name: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
    cedula?: string;
    address?: string;
};

export const authService = {
    async signUp({ email, password, fullName, firstName, lastName, phone, cedula }: any) {
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    first_name: firstName,
                    last_name: lastName,
                    phone,
                    cedula,
                }
            }
        });

        if (authError) throw authError;

        if (authData.user) {
            // Create customer record linked to user_id
            const { error: customerError } = await supabase.from('customers').insert({
                user_id: authData.user.id,
                full_name: fullName,
                first_name: firstName,
                last_name: lastName,
                email: email,
                phone: phone,
                cedula: cedula
            });

            if (customerError) console.error('Error creating customer record:', customerError);
        }

        return authData;
    },

    async signIn({ email, password }: any) {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            if ((email === 'admin@olivagarden.com' || email === 'user@olivagarden.com') && password === 'demo123') {
                // Return a mock session-like object
                const mockData = {
                    user: {
                        id: email === 'admin@olivagarden.com' ? 'admin-id' : 'user-id',
                        email: email,
                        user_metadata: {
                            full_name: email === 'admin@olivagarden.com' ? 'Admin Oliva' : 'Usuario Demo'
                        }
                    },
                    session: {
                        access_token: 'fake-token',
                        user: { id: email === 'admin@olivagarden.com' ? 'admin-id' : 'user-id', email }
                    }
                };

                // Persist mock session
                if (typeof window !== 'undefined') {
                    localStorage.setItem('oliva_mock_session', JSON.stringify(mockData));
                    // Dispatch custom event to notify useAuth
                    window.dispatchEvent(new Event('mockAuthStateChange'));
                }

                return mockData;
            }
            throw new Error('Credenciales inválidas para modo demo');
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
        return data;
    },

    async signOut() {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('oliva_mock_session');
                window.dispatchEvent(new Event('mockAuthStateChange'));
            }
            return;
        }
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },

    async getSession() {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            if (typeof window !== 'undefined') {
                const saved = localStorage.getItem('oliva_mock_session');
                return saved ? JSON.parse(saved).session : null;
            }
            return null;
        }
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        return data.session;
    },

    async getUserProfile(userId: string): Promise<UserProfile | null> {
        // Mock data fallback if no configuration
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            return {
                id: userId,
                email: 'demo@olivagarden.com',
                full_name: 'Usuario Demo',
                first_name: 'Usuario',
                last_name: 'Demo',
                phone: '+58 412 123 4567',
                cedula: '12345678',
                address: 'C.C. Oliva, Ciudad Ojeda'
            };
        }

        const { data, error } = await supabase
            .from('customers')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (error) {
            console.error('Error fetching user profile:', error);
            return null;
        }

        return data;
    },

    async getCustomerOrders(customerId: string) {
        // Mock data fallback if no configuration
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            return [
                {
                    id: '1',
                    created_at: new Date(Date.now() - 86400000).toISOString(),
                    total_usd: 45.50,
                    total_ves: 1660.75,
                    status: 'Delivered',
                    payment_method: 'Pago Móvil',
                    order_items: [
                        { id: 'i1', quantity: 2, price_at_time: 15.00, dish: { name: 'Pasta Carbonara', image_url: '/dishes/pasta-1.jpg' } },
                        { id: 'i2', quantity: 1, price_at_time: 15.50, dish: { name: 'Vino Tinto Reserva', image_url: '/dishes/wine-1.jpg' } }
                    ]
                },
                {
                    id: '2',
                    created_at: new Date(Date.now() - 172800000).toISOString(),
                    total_usd: 22.00,
                    total_ves: 803.00,
                    status: 'Delivered',
                    payment_method: 'Stripe',
                    order_items: [
                        { id: 'i3', quantity: 1, price_at_time: 22.00, dish: { name: 'Pizza Margherita XL', image_url: '/dishes/pizza-1.jpg' } }
                    ]
                }
            ];
        }

        const { data, error } = await supabase
            .from('orders')
            .select(`
                *,
                order_items (
                    *,
                    dish:dishes(*)
                )
            `)
            .eq('customer_id', customerId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching customer orders:', error);
            throw error;
        }

        return data;
    }
};
