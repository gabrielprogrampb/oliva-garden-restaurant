'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, User, Mail, MessageSquare } from 'lucide-react';
import Input from '../ui/Input';
import { Card } from '../ui/Card';

interface DeliveryFormProps {
    onDataChange: (data: any) => void;
    data: any;
}

export default function DeliveryForm({ onDataChange, data }: DeliveryFormProps) {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onDataChange({ ...data, [name]: value });
    };

    return (
        <Card className="p-8">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-olive-100 dark:bg-olive-800 rounded-xl flex items-center justify-center text-olive-500">
                    <MapPin className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-xl font-display font-bold text-olive-900 dark:text-cream-200">
                        Detalles de Entrega
                    </h3>
                    <p className="text-xs text-olive-400 font-medium">¿A dónde enviamos tu pedido?</p>
                </div>
            </div>

            <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <Input
                        label="Nombre Completo"
                        name="fullName"
                        value={data.fullName || ''}
                        onChange={handleChange}
                        placeholder="Ej: Juan Pérez"
                        required
                        icon={<User className="w-5 h-5" />}
                    />
                    <Input
                        label="Teléfono de Contacto"
                        name="phone"
                        value={data.phone || ''}
                        onChange={handleChange}
                        placeholder="+58 412 1234567"
                        required
                        icon={<Phone className="w-5 h-5" />}
                    />
                </div>

                <Input
                    label="Correo Electrónico"
                    name="email"
                    type="email"
                    value={data.email || ''}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    required
                    icon={<Mail className="w-5 h-5" />}
                />

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-olive-700 dark:text-cream-300">
                        Dirección Exacta
                    </label>
                    <div className="relative">
                        <textarea
                            name="address"
                            value={data.address || ''}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Ej: Av. Universidad, Edif. Los Olivos, Apto 4B. Punto de referencia: Al lado de la panadería."
                            className="w-full px-4 py-3 bg-white dark:bg-olive-800/50 border-2 border-olive-200 dark:border-olive-700 rounded-lg focus:outline-none focus:border-gold-500 transition-colors resize-none text-olive-900 dark:text-cream-200"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-olive-700 dark:text-cream-300">
                        Instrucciones Adicionales (Opcional)
                    </label>
                    <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-olive-400" />
                        <textarea
                            name="notes"
                            value={data.notes || ''}
                            onChange={handleChange}
                            rows={2}
                            placeholder="Ej: El timbre no funciona, favor llamar al llegar."
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-olive-800/50 border-2 border-olive-200 dark:border-olive-700 rounded-lg focus:outline-none focus:border-gold-500 transition-colors resize-none text-olive-900 dark:text-cream-200"
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
}
